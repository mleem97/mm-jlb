"use client";

import { useId, useState } from "react";
import { Key } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { useAIConfig } from "@/lib/ai/config";
import { testAIConnection } from "@/lib/ai/testConnection";
import { refreshServerAccess, useServerAccess } from "@/lib/security/clientAccess";

export function KeyField() {
  const t = useTranslations("ai");
  const id = useId();
  const { config, updateConfig } = useAIConfig();
  const access = useServerAccess();
  const [testing, setTesting] = useState(false);
  const test = async () => {
    setTesting(true);
    try { await testAIConnection(config); toast.success(t("keyWorks")); }
    catch (error) { toast.error(error instanceof Error ? error.message : t("connectionError")); void refreshServerAccess(); }
    finally { setTesting(false); }
  };
  return <div className="space-y-2">
    <Label htmlFor={id}>{t("apiKey")}</Label>
    <div className="flex gap-2">
      <div className="relative flex-1">
        <Key className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input id={id} type="password" autoComplete="off"
          placeholder={config.provider === "ollama" ? "Optional — lokal nicht erforderlich" : "sk-... / api-key-..."}
          value={config.apiKey} onChange={(event) => { updateConfig({ apiKey: event.target.value }); }} className="pl-9" />
      </div>
      <Button type="button" variant="outline" size="sm" className="shrink-0" onClick={() => { void test(); }}
        disabled={testing || access !== "authorized" || (!config.apiKey && config.provider !== "ollama")}>
        {t(testing ? "testing" : "testConnection")}
      </Button>
    </div>
  </div>;
}
