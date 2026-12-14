import { ContentLines, PhotoBlock, SectionTitle, SkillBadges } from "./PreviewElements";
import type { PreviewData } from "./previewData";

export function TechPreview({ displayName, displayEmail, displayPhone, pc, sc, isMinimal, isCentered, showPhoto, photoLeft }: PreviewData) {
  return (
    <div className="flex-1 flex flex-col min-w-0">
      {/* Thin accent bar on top */}
      <div style={{ height: 4, backgroundColor: pc }} />
      <div className={`px-3 py-2 ${isCentered ? "text-center" : ""}`}>
        <div className="flex items-start justify-between">
          <div className={isCentered ? "w-full" : ""}>
            <div className={`font-bold ${isMinimal ? "text-[9px]" : "text-[11px]"}`} style={{ color: pc }}>
              {displayName}
            </div>
            {!isMinimal && <div className="text-[5px] text-gray-500 mt-0.5">{displayEmail} · {displayPhone}</div>}
          </div>
          {showPhoto && <PhotoBlock primaryColor={pc} secondaryColor={sc} size={34} className={photoLeft ? "order-first mr-2" : "ml-2"} />}
        </div>
      </div>
      {/* Tech stack badges first */}
      <div className="px-3">
        <SectionTitle primaryColor={pc}>Tech Stack</SectionTitle>
        <SkillBadges primaryColor={pc} secondaryColor={sc} items={["React", "TypeScript", "Node.js", "Docker"]} />
      </div>
      <div className="px-3 py-2 space-y-2">
        <div><SectionTitle primaryColor={pc}>Projekte</SectionTitle><ContentLines widths={["100%", "85%"]} /></div>
        <div><SectionTitle primaryColor={pc}>Berufserfahrung</SectionTitle><ContentLines widths={["100%", "70%"]} /></div>
      </div>
    </div>
  );
}
