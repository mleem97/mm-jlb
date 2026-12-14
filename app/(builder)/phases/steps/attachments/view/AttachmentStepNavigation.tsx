import { ChevronRight, SkipForward } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DocumentStepNavigation } from "../../layout/view/DocumentStepOverview";
import type { useAttachmentManager } from "../useAttachmentManager";

type Props = { model: ReturnType<typeof useAttachmentManager> };

export function AttachmentStepNavigation({ model }: Props) {
  const { tc, handleNext } = model;
  return (
    <DocumentStepNavigation backHref="/phases/layout-design" backLabel={tc("back")}>
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" className="text-muted-foreground">
          <Link href="/phases/export">
            <SkipForward className="h-4 w-4 mr-1" />
            {tc("skip")}
          </Link>
        </Button>
        <Button onClick={handleNext}>
          {tc("next")}
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </DocumentStepNavigation>
  );
}
