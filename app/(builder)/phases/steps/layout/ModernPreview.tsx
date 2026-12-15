import { ContentLines, PhotoBlock, SectionTitle, SkillBadges } from "./PreviewElements";
import type { PreviewData } from "./previewData";

export function ModernPreview({ displayName, displayEmail, displayPhone, pc, sc, isMinimal, isCentered, showPhoto, photoLeft }: PreviewData) {
  return (
    <div className="flex-1 flex flex-col min-w-0">
      {/* Colored header band */}
      <div
        className={`px-3 py-2.5 ${isCentered ? "text-center" : ""}`}
        style={{ backgroundColor: pc, color: "#fff" }}
      >
        <div className="flex items-start justify-between">
          <div className={isCentered ? "w-full" : ""}>
            <div className={`font-bold ${isMinimal ? "text-[9px]" : "text-[11px]"}`}>
              {displayName}
            </div>
            {!isMinimal && (
              <div className="text-[6px] opacity-80 mt-0.5">
                {displayEmail} · {displayPhone}
              </div>
            )}
          </div>
          {showPhoto && <PhotoBlock primaryColor={pc} secondaryColor={sc} size={36} className={photoLeft ? "order-first mr-2" : "ml-2"} />}
        </div>
      </div>
      {/* Accent left bar + content */}
      <div className="flex flex-1">
        <div style={{ width: 3, backgroundColor: pc }} />
        <div className="flex-1 px-3 py-2 space-y-2">
          <div><SectionTitle primaryColor={pc}>Berufserfahrung</SectionTitle><ContentLines /></div>
          <div><SectionTitle primaryColor={pc}>Ausbildung</SectionTitle><ContentLines widths={["100%", "75%"]} /></div>
          <div><SectionTitle primaryColor={pc}>Kenntnisse</SectionTitle><SkillBadges primaryColor={pc} secondaryColor={sc} /></div>
        </div>
      </div>
    </div>
  );
}
