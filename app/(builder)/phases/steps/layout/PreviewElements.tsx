interface PreviewColors { primaryColor: string; secondaryColor: string; }

/** Reusable photo placeholder */
export const PhotoBlock = ({ primaryColor: pc, secondaryColor: sc, round = false, size = 32, className = "" }: PreviewColors & { round?: boolean; size?: number; className?: string; }) => (
  <div
    className={`flex items-center justify-center shrink-0 ${round ? "rounded-full" : "rounded-sm"} ${className}`}
    style={{
      width: round ? size : size * 0.8,
      height: size,
      backgroundColor: sc,
    }}
  >
    <span className="text-[5px] font-bold" style={{ color: pc }}>Foto</span>
  </div>
);

/** Reusable section heading */
export const SectionTitle = ({ primaryColor: pc, children, style }: Pick<PreviewColors, "primaryColor"> & { children: React.ReactNode; style?: React.CSSProperties; }) => (
  <div
    className="text-[7px] font-bold pb-0.5 mb-1"
    style={{
      color: pc,
      borderBottom: `1px solid ${pc}40`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Placeholder content lines */
export const ContentLines = ({ widths = ["100%", "80%", "60%"] }: { widths?: string[]; }) => (
  <div className="space-y-1">
    {widths.map((w, i) => (
      <div key={i} className="h-[3px] rounded-full bg-gray-200" style={{ width: w }} />
    ))}
  </div>
);

/** Skill badges */
export const SkillBadges = ({ primaryColor: pc, secondaryColor: sc, items = ["Skill 1", "Skill 2", "Skill 3"] }: PreviewColors & { items?: string[]; }) => (
  <div className="flex gap-1 flex-wrap">
    {items.map((s) => (
      <div
        key={s}
        className="text-[5px] rounded px-1 py-0.5"
        style={{ backgroundColor: sc, color: pc }}
      >
        {s}
      </div>
    ))}
  </div>
);
