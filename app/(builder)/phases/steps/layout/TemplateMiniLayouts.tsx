import type { templates } from "@/lib/data/templates";

type PreviewColors = (typeof templates)[number]["previewColors"];

function previewLineStyle(text: string, opacity = 0.15) {
  return { backgroundColor: text, opacity };
}

export function ClassicMiniPreview({ bg, accent, text }: PreviewColors) {
  return (
    <div className="h-36 relative" style={{ backgroundColor: bg }}>
      {/* Name with bottom border — single column, no sidebar */}
      <div className="px-4 pt-4">
        <div className="h-3 w-2/3 rounded-sm" style={{ backgroundColor: accent }} />
        <div className="h-[1px] mt-2 w-full" style={{ backgroundColor: accent, opacity: 0.3 }} />
      </div>
      <div className="px-4 mt-2 space-y-1.5">
        <div className="h-1.5 rounded-full w-1/3" style={{ backgroundColor: text, opacity: 0.12 }} />
        <div className="h-[1px] mt-1 mb-1 w-full" style={{ backgroundColor: accent, opacity: 0.2 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-4/5" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-1/3 mt-2" style={{ backgroundColor: text, opacity: 0.12 }} />
        <div className="h-[1px] mt-1 mb-1 w-full" style={{ backgroundColor: accent, opacity: 0.2 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-3/5" style={previewLineStyle(text)} />
      </div>
    </div>
  );
}

export function ModernMiniPreview({ bg, accent, text }: PreviewColors) {
  return (
    <div className="h-36 relative" style={{ backgroundColor: bg }}>
      {/* Colored header band with name inside */}
      <div
        className="px-4 pt-3 pb-2"
        style={{ backgroundColor: accent }}
      >
        <div className="h-3 w-1/2 rounded-sm bg-white/90" />
        <div className="h-1 mt-1 w-2/3 rounded-full bg-white/50" />
      </div>
      {/* Left accent bar */}
      <div className="absolute left-0 top-[52px] bottom-0 w-1" style={{ backgroundColor: accent }} />
      <div className="pl-5 pr-4 mt-2 space-y-1.5">
        <div className="h-1.5 w-1/3 rounded-sm" style={{ backgroundColor: accent, opacity: 0.6 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-4/5" style={previewLineStyle(text)} />
        <div className="h-1.5 w-1/3 rounded-sm mt-1" style={{ backgroundColor: accent, opacity: 0.6 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-2/3" style={previewLineStyle(text)} />
      </div>
    </div>
  );
}

export function CreativeMiniPreview({ bg, accent, text }: PreviewColors) {
  return (
    <div className="h-36 relative flex" style={{ backgroundColor: bg }}>
      {/* Left sidebar */}
      <div className="w-[72px] shrink-0 p-2 pt-3" style={{ backgroundColor: accent }}>
        <div className="h-8 w-8 mx-auto rounded-full bg-white/30" />
        <div className="mt-2 space-y-1">
          <div className="h-1 rounded-full bg-white/60 w-full" />
          <div className="h-1 rounded-full bg-white/40 w-4/5" />
          <div className="h-1 rounded-full bg-white/40 w-3/5" />
          <div className="mt-2 h-1 rounded-full bg-white/60 w-full" />
          <div className="h-1 rounded-full bg-white/40 w-4/5" />
        </div>
      </div>
      {/* Main content */}
      <div className="flex-1 p-3 space-y-2">
        <div className="h-2.5 w-3/4 rounded-sm" style={{ backgroundColor: accent, opacity: 0.8 }} />
        <div className="h-1 w-1/2 rounded-full" style={previewLineStyle(text, 0.1)} />
        <div className="h-1.5 w-1/4 rounded-sm mt-1" style={{ backgroundColor: accent, opacity: 0.5 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-4/5" style={previewLineStyle(text)} />
        <div className="h-1.5 w-1/4 rounded-sm mt-1" style={{ backgroundColor: accent, opacity: 0.5 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
      </div>
    </div>
  );
}

export function TechMiniPreview({ bg, accent, text }: PreviewColors) {
  return (
    <div className="h-36 relative" style={{ backgroundColor: bg }}>
      {/* Thin top accent stripe */}
      <div className="h-1.5" style={{ backgroundColor: accent }} />
      <div className="px-4 pt-2">
        <div className="h-2.5 w-2/5 rounded-sm" style={{ backgroundColor: accent, opacity: 0.85 }} />
        <div className="h-1 w-1/3 rounded-full mt-1" style={previewLineStyle(text, 0.1)} />
      </div>
      {/* Tech stack badges */}
      <div className="px-4 mt-2 flex gap-1 flex-wrap">
        {[28, 22, 32, 18, 26].map((w, i) => (
          <div
            key={i}
            className="h-2.5 rounded-sm"
            style={{ width: w, backgroundColor: accent, opacity: 0.15 }}
          />
        ))}
      </div>
      <div className="px-4 mt-2 space-y-1.5">
        <div className="h-1.5 w-1/3 rounded-sm" style={{ backgroundColor: accent, opacity: 0.5 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-3/4" style={previewLineStyle(text)} />
      </div>
    </div>
  );
}

export function ExecutiveMiniPreview({ bg, accent, text }: PreviewColors) {
  return (
    <div className="h-36 relative" style={{ backgroundColor: bg }}>
      {/* Elegant name, thin line — no color blocks */}
      <div className="px-4 pt-5">
        <div className="h-3 w-1/2 rounded-sm" style={{ backgroundColor: accent, opacity: 0.85 }} />
        <div className="h-[0.5px] mt-1.5 w-1/3" style={{ backgroundColor: accent, opacity: 0.2 }} />
        <div className="h-1 w-2/3 rounded-full mt-1" style={previewLineStyle(text, 0.08)} />
      </div>
      <div className="px-4 mt-3 space-y-1.5">
        <div className="h-1 w-1/4 rounded-sm uppercase tracking-widest" style={{ backgroundColor: accent, opacity: 0.35 }} />
        <div className="h-[0.5px] w-1/4" style={{ backgroundColor: accent, opacity: 0.2 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
        <div className="h-1.5 rounded-full w-4/5" style={previewLineStyle(text)} />
        <div className="h-1 w-1/4 rounded-sm mt-1.5" style={{ backgroundColor: accent, opacity: 0.35 }} />
        <div className="h-[0.5px] w-1/4" style={{ backgroundColor: accent, opacity: 0.2 }} />
        <div className="h-1.5 rounded-full w-full" style={previewLineStyle(text)} />
      </div>
    </div>
  );
}

export function AcademicMiniPreview({ bg, accent, text }: PreviewColors) {
  return (
    <div className="h-36 relative" style={{ backgroundColor: bg }}>
      {/* Dense, clean, section-heavy layout */}
      <div className="px-4 pt-3">
        <div className="h-2.5 w-2/5 rounded-sm" style={{ backgroundColor: accent }} />
        <div className="h-1 w-1/2 rounded-full mt-1" style={previewLineStyle(text, 0.1)} />
      </div>
      <div className="px-4 mt-2 space-y-1">
        <div className="h-1.5 w-1/3 rounded-sm" style={{ backgroundColor: accent, opacity: 0.55 }} />
        <div className="h-[1.5px] w-1/3" style={{ backgroundColor: accent, opacity: 0.4 }} />
        <div className="h-1 rounded-full w-full" style={previewLineStyle(text, 0.12)} />
        <div className="h-1 rounded-full w-4/5" style={previewLineStyle(text, 0.12)} />
        <div className="h-1.5 w-1/3 rounded-sm mt-1" style={{ backgroundColor: accent, opacity: 0.55 }} />
        <div className="h-[1.5px] w-1/3" style={{ backgroundColor: accent, opacity: 0.4 }} />
        <div className="h-1 rounded-full w-full" style={previewLineStyle(text, 0.12)} />
        <div className="h-1 rounded-full w-3/5" style={previewLineStyle(text, 0.12)} />
        <div className="h-1 rounded-full w-full" style={previewLineStyle(text, 0.12)} />
      </div>
    </div>
  );
}

export function FallbackMiniPreview({ bg, accent }: PreviewColors) {
  return (
    <div className="h-36 relative" style={{ backgroundColor: bg }}>
      <div className="absolute top-0 left-0 right-0 h-10" style={{ backgroundColor: accent }} />
    </div>
  );
}
