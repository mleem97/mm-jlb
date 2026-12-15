import type { ReactNode } from "react";
import { Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ManualLetterFormProps } from "./coverLetterFormTypes";

type FieldsProps = Pick<ManualLetterFormProps, "t" | "introduction" | "setIntroduction" | "mainBody" | "setMainBody" | "closing" | "setClosing">;

function ManualLetterField({ id, label, countLabel, placeholder, rows, value, minimum, error, onChange, children }: {
  id: string;
  label: string;
  countLabel: string;
  placeholder: string;
  rows: number;
  value: string;
  minimum: number;
  error: string;
  onChange: (value: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label} <span className="text-destructive">*</span></Label>
        <span className="text-xs text-muted-foreground">{countLabel}</span>
      </div>
      <Textarea
        id={id}
        placeholder={placeholder}
        rows={rows}
        value={value}
        onChange={(event) => { onChange(event.target.value); }}
      />
      {value.length > 0 && value.length < minimum && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      {children}
    </div>
  );
}

function MainBodyTips({ t }: Pick<ManualLetterFormProps, "t">) {
  return (
    <Card className="p-3 bg-muted/50 border-none">
      <div className="flex gap-2 text-xs text-muted-foreground">
        <Lightbulb className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
        <div>
          <p className="font-medium text-foreground mb-1">{t("mainBodyTipsTitle")}</p>
          <ul className="space-y-0.5 list-disc list-inside">
            <li>{t("mainBodyTip1")}</li>
            <li>{t("mainBodyTip2")}</li>
            <li>{t("mainBodyTip3")}</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}

export function ManualLetterFields({ t, introduction, setIntroduction, mainBody, setMainBody, closing, setClosing }: FieldsProps) {
  return <>
    <ManualLetterField
      id="introduction" label={t("introduction")} countLabel={t("characterCount", { count: introduction.length })}
      placeholder="Sehr geehrte/r Frau/Herr [Name], mit großem Interesse habe ich Ihre Stellenausschreibung als [Position] gelesen…"
      rows={4} value={introduction} onChange={setIntroduction} minimum={10} error={t("introMinChars")}
    />
    <ManualLetterField
      id="mainBody" label={t("mainBody")} countLabel={t("characterCount", { count: mainBody.length })}
      placeholder="Beschreiben Sie Ihre relevante Berufserfahrung, Fähigkeiten und Erfolge. Gehen Sie auf die Anforderungen der Stellenausschreibung ein…"
      rows={8} value={mainBody} onChange={setMainBody} minimum={50} error={t("mainBodyMinChars")}
    >
      <MainBodyTips t={t} />
    </ManualLetterField>
    <ManualLetterField
      id="closing" label={t("closing")} countLabel={t("characterCount", { count: closing.length })}
      placeholder="Über die Einladung zu einem persönlichen Gespräch freue ich mich sehr. Für Rückfragen stehe ich Ihnen gerne zur Verfügung."
      rows={3} value={closing} onChange={setClosing} minimum={10} error={t("closingMinChars")}
    />
  </>;
}
