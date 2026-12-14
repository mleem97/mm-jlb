import { ContentLines, PhotoBlock, SectionTitle, SkillBadges } from "./PreviewElements";
import type { PreviewData } from "./previewData";

export function CreativePreview({ displayName, displayEmail, displayPhone, pc, sc, isMinimal, isCentered, showPhoto }: PreviewData) {
  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div
        className="flex flex-col items-center pt-4 px-2 gap-2"
        style={{ width: 72, backgroundColor: pc, color: "#fff" }}
      >
        {showPhoto && <PhotoBlock primaryColor={pc} secondaryColor={sc} round size={40} />}
        <div className="mt-2 w-full px-1 space-y-1.5">
          <div className="h-[3px] rounded-full bg-white/60 w-full" />
          <div className="h-[3px] rounded-full bg-white/40 w-4/5" />
          <div className="h-[3px] rounded-full bg-white/40 w-3/5" />
          <div className="mt-2 h-[3px] rounded-full bg-white/60 w-full" />
          <div className="h-[3px] rounded-full bg-white/40 w-4/5" />
        </div>
      </div>
      {/* Main */}
      <div className="flex-1 flex flex-col px-3 py-2 space-y-2 min-w-0">
        <div className={`${isCentered ? "text-center" : ""}`}>
          <div className={`font-bold ${isMinimal ? "text-[9px]" : "text-[11px]"}`} style={{ color: pc }}>
            {displayName}
          </div>
          {!isMinimal && <div className="text-[5px] text-gray-500 mt-0.5">{displayEmail} · {displayPhone}</div>}
        </div>
        <div><SectionTitle primaryColor={pc}>Berufserfahrung</SectionTitle><ContentLines /></div>
        <div><SectionTitle primaryColor={pc}>Ausbildung</SectionTitle><ContentLines widths={["100%", "75%"]} /></div>
        <div><SectionTitle primaryColor={pc}>Kenntnisse</SectionTitle><SkillBadges primaryColor={pc} secondaryColor={sc} /></div>
      </div>
    </div>
  );
}
