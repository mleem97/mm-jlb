import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { selectClassName, TONALITY_OPTIONS } from "./constants";
import type { AiLetterFormProps } from "./coverLetterFormTypes";

type InputProps = Pick<AiLetterFormProps, "t" | "aiMotivation" | "setAiMotivation" | "aiStrengths" | "setAiStrengths" | "aiSpecialQualification" | "setAiSpecialQualification" | "aiTonality" | "setAiTonality">;

function AiPromptField({ id, label, placeholder, rows, value, onChange }: {
  id: string;
  label: string;
  placeholder: string;
  rows: number;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} placeholder={placeholder} rows={rows} value={value}
        onChange={(event) => { onChange(event.target.value); }} />
    </div>
  );
}

function AiTonalityField({ t, aiTonality, setAiTonality }:
  Pick<AiLetterFormProps, "t" | "aiTonality" | "setAiTonality">) {
  return (
    <div className="space-y-2">
      <Label htmlFor="aiTonality">{t("tonality")}</Label>
      <select id="aiTonality" className={selectClassName} value={aiTonality}
        onChange={(event) => {
          const tonality = TONALITY_OPTIONS.find((option) => option.value === event.target.value);
          if (tonality) setAiTonality(tonality.value);
        }}>
        {TONALITY_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{t(option.key)}</option>
        ))}
      </select>
    </div>
  );
}

export function AiLetterInputs(props: InputProps) {
  const { t } = props;
  return (
    <div className="space-y-4">
      <AiPromptField id="aiMotivation" label={t("motivation")} placeholder={t("motivationPlaceholder")}
        rows={3} value={props.aiMotivation} onChange={props.setAiMotivation} />
      <AiPromptField id="aiStrengths" label={t("strengths")} placeholder={t("strengthsPlaceholder")}
        rows={3} value={props.aiStrengths} onChange={props.setAiStrengths} />
      <AiPromptField id="aiSpecialQualification" label={t("specialQualification")} placeholder={t("specialQualificationPlaceholder")}
        rows={2} value={props.aiSpecialQualification} onChange={props.setAiSpecialQualification} />
      <AiTonalityField t={t} aiTonality={props.aiTonality} setAiTonality={props.setAiTonality} />
    </div>
  );
}
