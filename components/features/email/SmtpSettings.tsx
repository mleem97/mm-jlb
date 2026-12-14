"use client";

import { useId } from "react";
import { Loader2, Server, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useTranslations } from "@/i18n/client";
import { SMTP_PRESETS } from "@/lib/email/templates";
import { updateSmtpConfig } from "@/lib/email/clientConfig";
import type { SmtpConfig } from "@/lib/email/types";

function SmtpTextField({ label, value, placeholder, type = "text", update }: {
  label: string; value: string; placeholder: string; type?: "text" | "password"; update: (value: string) => void;
}) {
  const id = useId();
  return <div className="space-y-1">
    <Label htmlFor={id} className="text-xs">{label}</Label>
    <Input id={id} className="h-9 text-sm" value={value} type={type} placeholder={placeholder} autoComplete="off"
      onChange={(event) => { update(event.target.value); }} />
  </div>;
}

function SmtpFields({ smtp }: { smtp: SmtpConfig }) {
  const t = useTranslations("email");
  const id = useId();
  return <>
    <div className="grid gap-3 sm:grid-cols-[1fr_100px]">
      <SmtpTextField label={t("smtpServer")} value={smtp.host} placeholder="smtp.gmail.com" update={(host) => { updateSmtpConfig({ host }); }} />
      <div className="space-y-1">
        <Label htmlFor={id + "-port"} className="text-xs">{t("smtpPort")}</Label>
        <Input id={id + "-port"} className="h-9 text-sm" type="number" min={1} max={65535} step={1} placeholder="587"
          value={smtp.port} onChange={(event) => { updateSmtpConfig({ port: Number(event.target.value) }); }} />
      </div>
    </div>
    <SmtpTextField label={t("smtpUser")} value={smtp.user} placeholder="deine@email.de" update={(user) => { updateSmtpConfig({ user }); }} />
    <SmtpTextField label={t("smtpPassword")} value={smtp.pass} type="password" placeholder="••••••••" update={(pass) => { updateSmtpConfig({ pass }); }} />
    <div className="flex items-center gap-2">
      <input id={id + "-secure"} aria-label={t("useSsl")} type="checkbox" checked={smtp.secure} className="rounded"
        onChange={(event) => { updateSmtpConfig({ secure: event.target.checked }); }} />
      <Label htmlFor={id + "-secure"} className="cursor-pointer text-xs">{t("useSsl")}</Label>
    </div>
  </>;
}

export function SmtpSettings({ smtp, testing, onTest, authorized }: {
  smtp: SmtpConfig; testing: boolean; onTest: () => Promise<void>; authorized: boolean;
}) {
  const t = useTranslations("email");
  return <Card className="space-y-3 p-4">
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{t("quickSelect")}</p>
      <div className="flex flex-wrap gap-1.5">
        {SMTP_PRESETS.map((preset) => <Button key={preset.label} type="button" variant="outline" size="sm" className="h-7 text-xs"
          onClick={() => { updateSmtpConfig({ host: preset.host, port: preset.port, secure: preset.secure }); }}>{preset.label}</Button>)}
      </div>
    </div>
    <SmtpFields smtp={smtp} />
    <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={() => { void onTest(); }}
      disabled={!authorized || testing || !smtp.host || !smtp.user || !smtp.pass}>
      {testing ? <Loader2 className="size-3.5 animate-spin" /> : <Server className="size-3.5" />}
      {t(testing ? "testing" : "testConnection")}
    </Button>
    <div className="flex gap-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
      <Shield className="mt-0.5 size-3.5 shrink-0" /><span>{t("smtpPrivacy")}</span>
    </div>
  </Card>;
}
