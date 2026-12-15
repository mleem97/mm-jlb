import { Info } from "lucide-react";
import { useState } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import type { CoverLetterMetaFormData } from "@/lib/schemas/coverLetterFormSchema";
import { NOTICE_PERIOD_OPTIONS, selectClassName } from "./constants";

type Props = { form: UseFormReturn<CoverLetterMetaFormData> };

export function CoverLetterMetaInfo() {
  const t = useTranslations("step6");
  return (
    <div className="rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 p-4">
      <div className="flex gap-3">
        <Info className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
        <div className="text-sm text-sky-800 dark:text-sky-300">
          <p className="font-medium mb-1">{t("mandatoryInfoTitle")}</p>
          <p>
            {t("mandatoryInfoDescription")}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CoverLetterTimingFields({ form }: Props) {
  const t = useTranslations("step6");
  const { register } = form;
  return <>
    <div className="space-y-2">
      <Label htmlFor="entryDate">{t("entryDate")}</Label>
      <Input
        id="entryDate"
        type="date"
        {...register("entryDate")}
      />
    </div>

    {/* Salary Expectation */}
    <div className="space-y-2">
      <Label htmlFor="salaryExpectation">
        {t("salaryExpectation")}
      </Label>
      <Input
        id="salaryExpectation"
        placeholder='z. B. 55.000 - 65.000 €'
        {...register("salaryExpectation")}
      />
      <p className="text-xs text-muted-foreground">
        {t("salaryTip")}
      </p>
    </div>
  </>;
}

function useNoticePeriodChoice(form: UseFormReturn<CoverLetterMetaFormData>) {
  const [customSelected, setCustomSelected] = useState(false);
  const value = useWatch({ control: form.control, name: "noticePeriod" });
  const custom = customSelected || Boolean(
    value && !NOTICE_PERIOD_OPTIONS.some((option) => option === value),
  );
  const select = (selection: string) => {
    const useCustom = selection === "Sonstiges" || selection === "__custom__";
    setCustomSelected(useCustom);
    form.setValue("noticePeriod", useCustom ? "" : selection, { shouldValidate: true });
  };
  const reset = () => {
    setCustomSelected(false);
    form.setValue("noticePeriod", "", { shouldValidate: true });
  };
  return { value, custom, select, reset };
}

export function NoticePeriodField({ form }: Props) {
  const t = useTranslations("step6");
  const tc = useTranslations("common");
  const { register } = form;
  const model = useNoticePeriodChoice(form);
  return (
    <div className="space-y-2">
      <Label htmlFor="noticePeriod">{t("noticePeriod")}</Label>
      {!model.custom ? (
        <select
          id="noticePeriod"
          className={selectClassName}
          value={model.value ?? ""}
          onChange={(e) => { model.select(e.target.value); }}
        >
          <option value="">{tc("pleaseSelect")}</option>
          {NOTICE_PERIOD_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <div className="flex gap-2">
          <Input
            id="noticePeriod"
            placeholder="z. B. zum Quartalsende"
            {...register("noticePeriod")}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={model.reset}
          >
            {tc("back")}
          </Button>
        </div>
      )}
    </div>
  );
}
