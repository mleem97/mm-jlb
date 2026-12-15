export function StepProgress({ step, title, percent }: { step: number; title: string; percent: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">Schritt {step} von 9: {title}</span>
        <span className="text-sm text-muted-foreground">{percent}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary origin-left" style={{ transform: `scaleX(${percent / 100})` }} />
      </div>
    </div>
  );
}
