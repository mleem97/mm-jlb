"use client";

import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { useAIConfig } from "@/lib/ai/config";
import { PROVIDER_OPTIONS, getProviderModels, isAIProvider } from "@/lib/ai/providerCatalog";

const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ProviderFields() {
  const t = useTranslations("ai");
  const id = useId();
  const { config, updateConfig } = useAIConfig();
  return <>
    <div className="space-y-2">
      <Label htmlFor={id + "-provider"}>{t("provider")}</Label>
      <select id={id + "-provider"} aria-label={t("provider")} className={selectClass} value={config.provider}
        onChange={(event) => { if (isAIProvider(event.target.value)) updateConfig({ provider: event.target.value }); }}>
        {PROVIDER_OPTIONS.map((provider) => <option key={provider.value} value={provider.value}>{provider.label}</option>)}
      </select>
    </div>
    <div className="space-y-2">
      <Label htmlFor={id + "-model"}>{t("model")}</Label>
      <select id={id + "-model"} aria-label={t("model")} className={selectClass} value={config.model}
        onChange={(event) => { updateConfig({ model: event.target.value }); }}>
        {getProviderModels(config.provider).map((model) => <option key={model.value} value={model.value}>{model.label}</option>)}
      </select>
    </div>
    {config.provider === "ollama" && <div className="space-y-2">
      <Label htmlFor={id + "-url"}>Base URL</Label>
      <Input id={id + "-url"} type="url" placeholder="http://localhost:11434/v1" value={config.baseURL}
        onChange={(event) => { updateConfig({ baseURL: event.target.value }); }} />
      <p className="text-xs text-muted-foreground">Die Adresse muss vom Server erreichbar sein, auf dem diese Anwendung läuft.</p>
    </div>}
  </>;
}
