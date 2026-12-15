import { ContentLines } from "./PreviewElements";
import type { PreviewData } from "./previewData";

export function AcademicPreview({ displayName, displayEmail, displayPhone, pc, isMinimal, isCentered }: PreviewData) {
  return (
    <div className="flex-1 flex flex-col min-w-0">
      {/* Dense, section-heavy layout with bold headers + thick underlines */}
      <div className={`px-3 py-2 ${isCentered ? "text-center" : ""}`}>
        <div className={`font-bold ${isMinimal ? "text-[9px]" : "text-[11px]"}`} style={{ color: pc }}>
          {displayName}
        </div>
        {!isMinimal && <div className="text-[5px] text-gray-500 mt-0.5">{displayEmail} · {displayPhone}</div>}
      </div>
      <div className="flex-1 px-3 space-y-1.5">
        <div>
          <div className="text-[6.5px] font-bold" style={{ color: pc, borderBottom: `1.5px solid ${pc}` }}>
            Forschungsinteressen
          </div>
          <ContentLines widths={["100%", "85%"]} />
        </div>
        <div>
          <div className="text-[6.5px] font-bold" style={{ color: pc, borderBottom: `1.5px solid ${pc}` }}>
            Bildung
          </div>
          <ContentLines widths={["100%", "70%"]} />
        </div>
        <div>
          <div className="text-[6.5px] font-bold" style={{ color: pc, borderBottom: `1.5px solid ${pc}` }}>
            Publikationen
          </div>
          <ContentLines widths={["100%", "90%", "100%"]} />
        </div>
        <div>
          <div className="text-[6.5px] font-bold" style={{ color: pc, borderBottom: `1.5px solid ${pc}` }}>
            Akademische Laufbahn
          </div>
          <ContentLines widths={["100%", "75%"]} />
        </div>
      </div>
    </div>
  );
}
