"use client";

import { submitForm } from "@/lib/forms/submit";

import { ChevronRight } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RequiredPersonalFields, OptionalPersonalFields } from "./personal-data/personal-fields";
import { PersonalSidebar } from "./personal-data/personal-sidebar";
import { usePersonalDataForm } from "./personal-data/use-personal-data-form";

export default function Step1PersonalData() {
  const t = useTranslations("step1");
  const tc = useTranslations("common");
  const model = usePersonalDataForm();
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Schritt 1 von 9: {t("title")}</span>
          <span className="text-sm text-muted-foreground">11%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary w-[11%] transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300" /></div>
      </div>
      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <PersonalSidebar activeField={model.activeField} progress={model.progress} savedText={model.savedText} />
        <Card className="p-8">
          <form onSubmit={submitForm(model.form.handleSubmit(model.submit))} className="space-y-6">
            <RequiredPersonalFields form={model.form} onFocus={model.setActiveField} />
            <OptionalPersonalFields form={model.form} onFocus={model.setActiveField} />
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={() => { model.push("/intro"); }}>{tc("back")}</Button>
              <Button type="submit" size="lg" disabled={!model.form.formState.isValid} className="gap-2">
                {tc("next")}<ChevronRight className="size-4" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
