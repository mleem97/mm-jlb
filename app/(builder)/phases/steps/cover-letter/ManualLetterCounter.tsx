import { Badge } from "@/components/ui/badge";
import { MAX_CHARS } from "./constants";
import type { ManualLetterFormProps } from "./coverLetterFormTypes";

export function ManualLetterCounter({ t, tc, totalChars }: Pick<ManualLetterFormProps, "t" | "tc" | "totalChars">) {
  return (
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
  );
}
