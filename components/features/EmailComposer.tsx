"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import {
  Key,
  Loader2,
  Mail,
  Send,
  Server,
  Shield,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

import { useApplicationStore } from "@/store/applicationStore";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  generateEmailContent,
  EMAIL_TEMPLATE_LABELS,
  SMTP_PRESETS,
  type EmailTemplate,
} from "@/lib/email/templates";
import {
  sendApplicationEmail,
  testSmtpConnection,
  type SmtpConfig,
} from "@/app/actions/sendEmail";
import { MAX_EMAIL_ATTACHMENT_BYTES } from "@/lib/email/limits";

const SMTP_STORAGE_KEY = "jlb:smtp:config";
const SMTP_CHANGE_EVENT = "jlb:smtp:change";
const DEFAULT_SMTP_CONFIG: SmtpConfig = {
  host: "", port: 587, user: "", pass: "", secure: false,
};
let memorySmtpSnapshot: string | null = null;
let smtpStorageWriteFailed = false;

function getSmtpSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  if (smtpStorageWriteFailed) return memorySmtpSnapshot;
  try {
    return window.localStorage.getItem(SMTP_STORAGE_KEY);
  } catch {
    return memorySmtpSnapshot;
  }
}

function getServerSmtpSnapshot(): null {
  return null;
}

function parseSmtpConfig(stored: string | null): SmtpConfig {
  if (!stored) return DEFAULT_SMTP_CONFIG;
  try {
    const config: unknown = JSON.parse(stored);
    if (!config || typeof config !== "object") return DEFAULT_SMTP_CONFIG;
    const values = config as Record<string, unknown>;
    return {
      host: typeof values.host === "string" ? values.host : "",
      port: typeof values.port === "number" && Number.isFinite(values.port) ? values.port : 587,
      user: typeof values.user === "string" ? values.user : "",
      pass: typeof values.pass === "string" ? values.pass : "",
      secure: typeof values.secure === "boolean" ? values.secure : false,
    };
  } catch {
    return DEFAULT_SMTP_CONFIG;
  }
}

function subscribeToSmtp(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === SMTP_STORAGE_KEY || event.key === null) {
      smtpStorageWriteFailed = false;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SMTP_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SMTP_CHANGE_EVENT, onChange);
  };
}

function saveSmtpConfig(config: SmtpConfig) {
  memorySmtpSnapshot = JSON.stringify(config);
  try {
    window.localStorage.setItem(SMTP_STORAGE_KEY, memorySmtpSnapshot);
    smtpStorageWriteFailed = false;
  } catch {
    // Keep the form usable for this page when browser storage is unavailable.
    smtpStorageWriteFailed = true;
  }
  window.dispatchEvent(new Event(SMTP_CHANGE_EVENT));
}

export function EmailComposer() {
  const t = useTranslations("email");
  const { personalData, jobPosting, addTrackerEntry } = useApplicationStore();

  // SMTP Config
  const smtpSnapshot = useSyncExternalStore(
    subscribeToSmtp,
    getSmtpSnapshot,
    getServerSmtpSnapshot,
  );
  const smtp = useMemo(() => parseSmtpConfig(smtpSnapshot), [smtpSnapshot]);
  const [showSmtpConfig, setShowSmtpConfig] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [verifiedSmtp, setVerifiedSmtp] = useState<SmtpConfig | null>(null);
  const connectionVerified = verifiedSmtp === smtp;

  // Email content
  const [to, setTo] = useState("");
  const [draft, setDraft] = useState<ReturnType<typeof generateEmailContent> | null>(null);
  const [isSending, setIsSending] = useState(false);

  const templateData = useMemo(() => ({
    firstName: personalData.firstName || "Max",
    lastName: personalData.lastName || "Mustermann",
    jobTitle: jobPosting?.jobTitle || "die ausgeschriebene Stelle",
    companyName: jobPosting?.companyName || "Ihr Unternehmen",
    contactPerson: jobPosting?.contactPerson,
  }), [personalData.firstName, personalData.lastName, jobPosting]);
  const defaultContent = useMemo(
    () => generateEmailContent("formal", templateData),
    [templateData],
  );
  // Follow restored application data until the user edits or selects a template.
  const { subject, body } = draft ?? defaultContent;

  const applyTemplate = useCallback(
    (template: EmailTemplate) => {
      setDraft(generateEmailContent(template, templateData));
      toast.success(t("templateApplied", { name: EMAIL_TEMPLATE_LABELS[template] }));
    },
    [templateData, t],
  );

  const updateSmtp = useCallback((updates: Partial<SmtpConfig>) => {
    const next = { ...parseSmtpConfig(getSmtpSnapshot()), ...updates };
    saveSmtpConfig(next);
    setVerifiedSmtp(null);
  }, []);

  const handleTestConnection = useCallback(async () => {
    if (!smtp.host || !smtp.user || !smtp.pass) {
      toast.error(t("fillAllFields"));
      return;
    }
    setTestingConnection(true);
    setVerifiedSmtp(null);
    try {
      const result = await testSmtpConnection(smtp);
      if (result.success) {
        // A result only verifies the settings that were actually tested.
        setVerifiedSmtp(smtp);
        toast.success(t("connectionOk"));
      } else {
        toast.error(`${t("connectionFailed")}: ${result.error}`);
      }
    } catch {
      toast.error(t("testFailed"));
    } finally {
      setTestingConnection(false);
    }
  }, [smtp, t]);

  const handleSend = useCallback(async () => {
    if (!smtp.host || !smtp.user || !smtp.pass) {
      toast.error(t("configureFirst"));
      setShowSmtpConfig(true);
      return;
    }
    if (!to) {
      toast.error(t("enterRecipient"));
      return;
    }
    if (!subject) {
      toast.error(t("enterSubject"));
      return;
    }

    setIsSending(true);
    try {
      // Generate PDF attachment
      let pdfBase64 = "";
      try {
        const { exportAsPdf } = await import("@/lib/export/pdfExport");
        const state = useApplicationStore.getState();
        const blob = await exportAsPdf(state);
        if (blob.size > MAX_EMAIL_ATTACHMENT_BYTES) {
          toast.error(t("attachmentTooLarge"));
          return;
        }
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const chunks: string[] = [];
        for (let offset = 0; offset < bytes.length; offset += 8192) {
          chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + 8192)));
        }
        pdfBase64 = btoa(chunks.join(""));
      } catch {
        toast.error(t("pdfError"));
        setIsSending(false);
        return;
      }

      const safeName = [personalData.firstName, personalData.lastName]
        .filter(Boolean)
        .join("_")
        .replace(/[^a-zA-Z0-9äöüÄÖÜß_-]/g, "_")
        .slice(0, 200);
      const fileName = `Bewerbung_${safeName}.pdf`;

      const result = await sendApplicationEmail(
        smtp,
        { to, subject, body },
        [{ filename: fileName, content: pdfBase64, contentType: "application/pdf" }],
      );

      if (result.success) {
        // Add tracker entry
        addTrackerEntry({
          id: crypto.randomUUID(),
          companyName: jobPosting?.companyName || "Unbekannt",
          jobTitle: jobPosting?.jobTitle || "Unbekannt",
          appliedAt: new Date().toISOString(),
          status: "gesendet",
          exportFormat: "pdf",
        });

        toast.success(t("sent"), {
          description: `Message-ID: ${result.messageId}`,
        });
      } else {
        toast.error(`${t("sendFailed")}: ${result.error}`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error(`${t("sendError")}: ${message}`);
    } finally {
      setIsSending(false);
    }
  }, [smtp, to, subject, body, personalData, jobPosting, addTrackerEntry, t]);

  return (
    <div className="space-y-4">
      {/* SMTP Config Toggle */}
      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowSmtpConfig((current) => !current)}
          className="gap-1.5"
        >
          <Server className="h-4 w-4" />
          {t("configureSmtp")}
        </Button>
        {connectionVerified ? (
          <Badge variant="secondary" className="gap-1 text-emerald-600">
            <CheckCircle2 className="h-3 w-3" />
            {t("connected")}
          </Badge>
        ) : null}
      </div>

      {/* SMTP Config Panel */}
      {showSmtpConfig ? (
        <Card className="p-4 space-y-3">
          {/* Presets */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground">{t("quickSelect")}</Label>
            <div className="flex flex-wrap gap-1.5">
              {SMTP_PRESETS.map((preset) => (
                <Button
                  key={preset.label}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() =>
                    updateSmtp({
                      host: preset.host,
                      port: preset.port,
                      secure: preset.secure,
                    })
                  }
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-[1fr_100px] gap-3">
            <div className="space-y-1">
              <Label className="text-xs">{t("smtpServer")}</Label>
              <Input
                placeholder="smtp.gmail.com"
                value={smtp.host}
                onChange={(e) => updateSmtp({ host: e.target.value })}
                className="h-9 text-sm"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{t("smtpPort")}</Label>
              <Input
                type="number"
                min={1}
                max={65535}
                step={1}
                placeholder="587"
                value={smtp.port}
                onChange={(e) => updateSmtp({ port: Number(e.target.value) })}
                className="h-9 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
              <Label className="text-xs">{t("smtpUser")}</Label>
            <div className="relative">
              <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="deine@email.de"
                value={smtp.user}
                onChange={(e) => updateSmtp({ user: e.target.value })}
                className="h-9 text-sm pl-8"
              />
            </div>
          </div>

          <div className="space-y-1">
              <Label className="text-xs">{t("smtpPassword")}</Label>
            <div className="relative">
              <Key className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                type="password"
                placeholder="••••••••"
                value={smtp.pass}
                onChange={(e) => updateSmtp({ pass: e.target.value })}
                className="h-9 text-sm pl-8"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="smtpSecure"
              checked={smtp.secure}
              onChange={(e) => updateSmtp({ secure: e.target.checked })}
              className="rounded"
            />
            <Label htmlFor="smtpSecure" className="text-xs cursor-pointer">
              {t("useSsl")}
            </Label>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleTestConnection}
            disabled={testingConnection || !smtp.host || !smtp.user || !smtp.pass}
            className="gap-1.5"
          >
            {testingConnection ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Server className="h-3.5 w-3.5" />
            )}
            {testingConnection ? t("testing") : t("testConnection")}
          </Button>

          {/* Privacy Notice */}
          <div className="flex gap-2 text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg p-2.5">
            <Shield className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>{t("smtpPrivacy")}</span>
          </div>
        </Card>
      ) : null}

      {/* Email Compose */}
      <div className="space-y-3">
        {/* Templates */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{t("template")}:</span>
          {(Object.keys(EMAIL_TEMPLATE_LABELS) as EmailTemplate[]).map((key) => (
            <Button
              key={key}
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={() => applyTemplate(key)}
            >
              {EMAIL_TEMPLATE_LABELS[key]}
            </Button>
          ))}
        </div>

        <div className="space-y-1">
          <Label htmlFor="email-to" className="text-sm">{t("to")}</Label>
          <Input
            id="email-to"
            type="email"
            placeholder="bewerbung@firma.de"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="email-subject" className="text-sm">{t("subject")}</Label>
          <Input
            id="email-subject"
            placeholder="Bewerbung als..."
            maxLength={200}
            value={subject}
            onChange={(event) => {
              const subject = event.target.value;
              setDraft((current) => ({ ...(current ?? defaultContent), subject }));
            }}
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="email-body" className="text-sm">{t("body")}</Label>
          <Textarea
            id="email-body"
            placeholder="Sehr geehrte Damen und Herren..."
            maxLength={50_000}
            rows={5}
            value={body}
            onChange={(event) => {
              const body = event.target.value;
              setDraft((current) => ({ ...(current ?? defaultContent), body }));
            }}
          />
        </div>

        <p className="text-xs text-muted-foreground">
          {t("attachPdf")}
        </p>
      </div>

      {/* Send Button */}
      <Button
        onClick={handleSend}
        disabled={isSending || !to || !subject}
        className="w-full gap-2"
      >
        {isSending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {t("sending")}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t("send")}
          </>
        )}
      </Button>
    </div>
  );
}
