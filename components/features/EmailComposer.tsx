"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/client";
import { useServerAccess } from "@/lib/security/clientAccess";
import { useSmtpConfig } from "@/lib/email/clientConfig";
import { useEmailDraft } from "@/lib/email/useDraft";
import { useEmailDelivery, useSmtpVerification } from "@/lib/email/useDelivery";
import { ServerAccessControl } from "./ServerAccessControl";
import { SmtpSettings } from "./email/SmtpSettings";
import { EmailDraftFields } from "./email/EmailDraftFields";

export function EmailComposer() {
  const t = useTranslations("email");
  const access = useServerAccess();
  const smtp = useSmtpConfig();
  const draft = useEmailDraft();
  const [showSmtpConfig, setShowSmtpConfig] = useState(false);
  const verification = useSmtpVerification(smtp);
  const delivery = useEmailDelivery(smtp, draft, () => { setShowSmtpConfig(true); });
  return <div className="space-y-4">
    <ServerAccessControl />
    <div className="flex items-center justify-between">
      <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={() => { setShowSmtpConfig((current) => !current); }}>
        <Server className="size-4" />{t("configureSmtp")}
      </Button>
      {verification.connectionVerified && <Badge variant="secondary" className="gap-1 text-emerald-600">
        <CheckCircle2 className="size-3" />{t("connected")}
      </Badge>}
    </div>
    {showSmtpConfig && <SmtpSettings smtp={smtp} authorized={access === "authorized"} testing={verification.testing} onTest={verification.test} />}
    <EmailDraftFields draft={draft} />
    <Button type="button" className="w-full gap-2" disabled={access !== "authorized" || delivery.sending || !draft.to || !draft.subject}
      onClick={() => { void delivery.send(); }}>
      {delivery.sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
      {t(delivery.sending ? "sending" : "send")}
    </Button>
  </div>;
}
