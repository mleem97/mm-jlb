"use client";

import {
  ChevronRight,
  Lightbulb
} from "lucide-react";
import { m as motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { MAX_CHARS } from "./constants";
import { useCoverLetterCompose } from "./useCoverLetterCompose";

type Props = Pick<ReturnType<typeof useCoverLetterCompose>, "t" | "tc" | "introduction" | "setIntroduction" | "mainBody" | "setMainBody" | "closing" | "setClosing" | "totalChars" | "handleSaveManual">;

export function ManualLetterForm({ t, tc, introduction, setIntroduction, mainBody, setMainBody, closing, setClosing, totalChars, handleSaveManual }: Props) {
  return (
    <motion.div
      key="manual"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {/* Introduction */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="introduction">
            {t("introduction")} <span className="text-destructive">*</span>
          </Label>
          <span className="text-xs text-muted-foreground">
            {t("characterCount", { count: introduction.length })}
          </span>
        </div>
        <Textarea
          id="introduction"
          placeholder="Sehr geehrte/r Frau/Herr [Name], mit großem Interesse habe ich Ihre Stellenausschreibung als [Position] gelesen…"
          rows={4}
          value={introduction}
          onChange={(e) => { setIntroduction(e.target.value); }}
        />
        {introduction.length > 0 && introduction.length < 10 && (
          <p className="text-sm text-destructive">
            {t("introMinChars")}
          </p>
        )}
      </div>

      {/* Main Body */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="mainBody">
            {t("mainBody")} <span className="text-destructive">*</span>
          </Label>
          <span className="text-xs text-muted-foreground">
            {t("characterCount", { count: mainBody.length })}
          </span>
        </div>
        <Textarea
          id="mainBody"
          placeholder="Beschreiben Sie Ihre relevante Berufserfahrung, Fähigkeiten und Erfolge. Gehen Sie auf die Anforderungen der Stellenausschreibung ein…"
          rows={8}
          value={mainBody}
          onChange={(e) => { setMainBody(e.target.value); }}
        />
        {mainBody.length > 0 && mainBody.length < 50 && (
          <p className="text-sm text-destructive">
            {t("mainBodyMinChars")}
          </p>
        )}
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
      </div>

      {/* Closing */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="closing">
            {t("closing")} <span className="text-destructive">*</span>
          </Label>
          <span className="text-xs text-muted-foreground">
            {t("characterCount", { count: closing.length })}
          </span>
        </div>
        <Textarea
          id="closing"
          placeholder="Über die Einladung zu einem persönlichen Gespräch freue ich mich sehr. Für Rückfragen stehe ich Ihnen gerne zur Verfügung."
          rows={3}
          value={closing}
          onChange={(e) => { setClosing(e.target.value); }}
        />
        {closing.length > 0 && closing.length < 10 && (
          <p className="text-sm text-destructive">
            {t("closingMinChars")}
          </p>
        )}
      </div>

      {/* Total Character Counter */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          {t("charsRecommended", { current: totalChars, max: MAX_CHARS })}
        </span>
        {totalChars > MAX_CHARS && (
          <Badge variant="destructive" className="text-xs">
            {tc("overLimit")}
          </Badge>
        )}
        {totalChars > 0 && totalChars <= MAX_CHARS && (
          <Badge variant="secondary" className="text-xs">
            {t("approxOnePage")}
          </Badge>
        )}
      </div>

      <div className="flex justify-end pt-2">
        <Button type="button" onClick={handleSaveManual} className="gap-2">
          {tc("saveAndContinue")}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>

  );
}
