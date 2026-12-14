"use client";

import { submitForm } from "@/lib/forms/submit";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Info
} from "lucide-react";
import { useCallback, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/i18n/client";
import {
  coverLetterMetaFormSchema,
  type CoverLetterMetaFormData
} from "@/lib/schemas/coverLetterFormSchema";
import { useApplicationStore } from "@/store/applicationStore";

import { NOTICE_PERIOD_OPTIONS, selectClassName } from "./constants";

export function SubStepMeta({ onComplete }: { onComplete: () => void; }) {
  const { coverLetterMeta, setCoverLetterMeta } = useApplicationStore();
  const t = useTranslations("step6");
  const tc = useTranslations("common");
  const [customNoticePeriodSelected, setCustomNoticePeriodSelected] = useState(false);

  const defaultValues: CoverLetterMetaFormData = {
    entryDate: coverLetterMeta?.entryDate ?? "",
    salaryExpectation: coverLetterMeta?.salaryExpectation ?? "",
    noticePeriod: coverLetterMeta?.noticePeriod ?? "",
  };

  const {
    register,
    handleSubmit,
    control,
    setValue,
  } = useForm<CoverLetterMetaFormData>({
    resolver: zodResolver(coverLetterMetaFormSchema),
    defaultValues,
    mode: "onChange",
  });

  // Check if current value is a custom value
  const noticePeriodValue = useWatch({ control, name: "noticePeriod" });
  const noticePeriodCustom = customNoticePeriodSelected || Boolean(
    noticePeriodValue &&
    !NOTICE_PERIOD_OPTIONS.includes(
      noticePeriodValue as (typeof NOTICE_PERIOD_OPTIONS)[number],
    ),
  );

  const handleNoticePeriodSelect = (value: string) => {
    if (value === "Sonstiges" || value === "__custom__") {
      setCustomNoticePeriodSelected(true);
      setValue("noticePeriod", "", { shouldValidate: true });
    } else {
      setCustomNoticePeriodSelected(false);
      setValue("noticePeriod", value, { shouldValidate: true });
    }
  };

  const onSubmit = useCallback(
    (data: CoverLetterMetaFormData) => {
      const hasData = data.entryDate || data.salaryExpectation || data.noticePeriod;
      setCoverLetterMeta(
        hasData
          ? {
            entryDate: data.entryDate || undefined,
            salaryExpectation: data.salaryExpectation || undefined,
            noticePeriod: data.noticePeriod || undefined,
          }
          : null,
      );
      toast.success(t("mandatoryInfoSaved"));
      onComplete();
    },
    [setCoverLetterMeta, onComplete, t],
  );

  return (
    <form onSubmit={submitForm(handleSubmit(onSubmit))} className="space-y-6">
      {/* Info Box */}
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

      {/* Entry Date */}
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

      {/* Notice Period */}
      <div className="space-y-2">
        <Label htmlFor="noticePeriod">{t("noticePeriod")}</Label>
        {!noticePeriodCustom ? (
          <select
            id="noticePeriod"
            className={selectClassName}
            value={noticePeriodValue ?? ""}
            onChange={(e) => { handleNoticePeriodSelect(e.target.value); }}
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
              onClick={() => {
                setCustomNoticePeriodSelected(false);
                setValue("noticePeriod", "", { shouldValidate: true });
              }}
            >
              {tc("back")}
            </Button>
          </div>
        )}
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" className="gap-2">
          {tc("saveAndFinish")}
          <CheckCircle2 className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}

// ═══════════════════════════════════════════════════════════
//  Main Component: Step6CoverLetter
// ═══════════════════════════════════════════════════════════
