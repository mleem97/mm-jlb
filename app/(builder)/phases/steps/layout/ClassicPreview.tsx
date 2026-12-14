import { ContentLines, PhotoBlock, SectionTitle, SkillBadges } from "./PreviewElements";
import type { PreviewData } from "./previewData";

export function ClassicPreview({ displayName, displayAddress, displayEmail, displayPhone, pc, sc, isMinimal, isCentered, showPhoto, photoLeft }: PreviewData) {
  return (
    <div className="flex-1 flex flex-col min-w-0">
      {/* Header — white background, name with underline */}
      <div
        className={`px-3 py-2.5 ${isCentered ? "text-center" : ""}`}
        style={{ borderBottom: `2px solid ${pc}` }}
      >
        <div className="flex items-start justify-between">
          <div className={isCentered ? "w-full" : ""}>
            <div className={`font-bold ${isMinimal ? "text-[9px]" : "text-[11px]"}`} style={{ color: pc }}>
              {displayName}
            </div>
            {!isMinimal && (
              <div className="text-[6px] text-gray-500 mt-0.5">
                {displayEmail} · {displayPhone}
              </div>
            )}
            {!isMinimal && (
              <div className="text-[5px] text-gray-400 mt-0.5">{displayAddress}</div>
            )}
          </div>
          {showPhoto && <PhotoBlock primaryColor={pc} secondaryColor={sc} size={38} className={photoLeft ? "order-first mr-2" : "ml-2"} />}
        </div>
      </div>
      <div className="flex-1 px-3 py-2 space-y-2">
        <div><SectionTitle primaryColor={pc}>Berufserfahrung</SectionTitle><ContentLines /></div>
        <div><SectionTitle primaryColor={pc}>Ausbildung</SectionTitle><ContentLines widths={["100%", "75%"]} /></div>
        <div><SectionTitle primaryColor={pc}>Kenntnisse</SectionTitle><SkillBadges primaryColor={pc} secondaryColor={sc} /></div>
      </div>
    </div>
  );
}
