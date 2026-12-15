const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#a855f7"] as const;

/** Fixed decorative geometry avoids random output during SSR and hydration. */
export const CONFETTI = Array.from({ length: 28 }, (_, id) => {
  const angle = id * 2.399963;
  const distance = 80 + (id % 7) * 32;
  return {
    id,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 200,
    rotation: ((id * 73) % 720) - 360,
    color: COLORS.at(id % COLORS.length) ?? COLORS[0],
    size: 4 + (id % 8),
    shape: id % 2 === 0 ? "circle" : "square",
    delay: (id % 6) * 0.05,
  };
});
