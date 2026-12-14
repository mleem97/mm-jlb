"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import { lockServerAccess, refreshServerAccess, unlockServerAccess, useServerAccess } from "@/lib/security/clientAccess";

function ServerUnlockForm({ onError }: { onError: (message: string | null) => void }) {
  const t = useTranslations("serverAccess");
  const inputId = useId();
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    onError(null);
    try { await unlockServerAccess(key); }
    catch (error) { onError(error instanceof Error ? error.message : t("failed")); }
    finally { setKey(""); setBusy(false); }
  };
  const onSubmit = (event: FormEvent) => { event.preventDefault(); void submit(); };
  return <form onSubmit={onSubmit} className="space-y-2">
    <p className="text-xs text-muted-foreground">{t("locked")}</p>
    <Label htmlFor={inputId}>{t("keyLabel")}</Label>
    <div className="flex gap-2">
      <Input id={inputId} type="password" autoComplete="current-password" maxLength={4096}
        value={key} onChange={(event) => { setKey(event.target.value); }} disabled={busy} />
      <Button type="submit" variant="outline" disabled={busy || !key}>{t(busy ? "unlocking" : "unlock")}</Button>
    </div>
  </form>;
}

export function ServerAccessControl() {
  const t = useTranslations("serverAccess");
  const status = useServerAccess();
  const [error, setError] = useState<string | null>(null);
  const lock = async () => {
    setError(null);
    try { await lockServerAccess(); }
    catch { setError(t("failed")); }
  };
  return <section className="rounded-lg border border-border p-3 space-y-2" aria-label={t("title")}>
    <h3 className="text-sm font-medium">{t("title")}</h3>
    {status === "loading" && <p role="status" className="text-xs">{t("checking")}</p>}
    {status === "unavailable" && <p className="text-xs text-muted-foreground">{t("unavailable")}</p>}
    {status === "locked" && <ServerUnlockForm onError={setError} />}
    {status === "authorized" && <div className="flex items-center justify-between gap-2">
      <p role="status" className="text-xs">{t("unlocked")}</p>
      <Button type="button" size="sm" variant="outline" onClick={() => { void lock(); }}>{t("lock")}</Button>
    </div>}
    {status === "error" && <div className="space-y-2">
      <p role="alert" className="text-xs">{t("failed")}</p>
      <Button type="button" size="sm" variant="outline" onClick={() => { void refreshServerAccess(); }}>{t("retry")}</Button>
    </div>}
    {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
  </section>;
}
