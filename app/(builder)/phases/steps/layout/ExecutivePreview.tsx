import { ContentLines, PhotoBlock } from "./PreviewElements";
import type { PreviewData } from "./previewData";

export function ExecutivePreview({ displayName, displayEmail, displayPhone, pc, sc, isMinimal, isCentered, showPhoto, photoLeft }: PreviewData) {
  return (
    <div className="flex-1 flex flex-col min-w-0">
      {/* Generous whitespace, elegant name, thin line */}
      <div className={`px-4 pt-4 pb-1 ${isCentered ? "text-center" : ""}`}>
        <div className="flex items-start justify-between">
          <div className={isCentered ? "w-full" : ""}>
            <div className={`font-bold ${isMinimal ? "text-[9px]" : "text-[12px]"}`} style={{ color: pc }}>
              {displayName}
            </div>
            <div className="mt-1" style={{ height: 0.5, backgroundColor: pc, opacity: 0.3, width: "40%" }} />
            {!isMinimal && (
              <div className="text-[5px] text-gray-400 mt-1">{displayEmail} · {displayPhone}</div>
            )}
          </div>
          {showPhoto && <PhotoBlock primaryColor={pc} secondaryColor={sc} size={38} className={photoLeft ? "order-first mr-3" : "ml-3"} />}
        </div>
      </div>
      <div className="flex-1 px-4 py-2 space-y-2.5">
        <div>
          <div className="text-[5.5px] font-bold tracking-[0.1em] uppercase pb-0.5 mb-1" style={{ color: pc, borderBottom: `0.5px solid ${pc}30` }}>
            Berufserfahrung
          </div>
          <ContentLines />
        </div>
        <div>
          <div className="text-[5.5px] font-bold tracking-[0.1em] uppercase pb-0.5 mb-1" style={{ color: pc, borderBottom: `0.5px solid ${pc}30` }}>
            Bildung
          </div>
          <ContentLines widths={["100%", "70%"]} />
        </div>
        <div>
          <div className="text-[5.5px] font-bold tracking-[0.1em] uppercase pb-0.5 mb-1" style={{ color: pc, borderBottom: `0.5px solid ${pc}30` }}>
            Kenntnisse
          </div>
          <div className="text-[5px] text-gray-400">React, TypeScript, Leadership, Strategie</div>
        </div>
      </div>
    </div>
  );
}
