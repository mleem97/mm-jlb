"use client";

import { useMemo } from "react";
import { calculateJobMatch } from "@/lib/utils/jobMatchScore";
import type { Skill } from "@/types/skills";
import type { WorkExperience } from "@/types/workExperience";
import type { Education } from "@/types/education";

interface JobMatchScoreProps {
  jobDescriptionText: string;
  skills: Skill[];
  workExperience: WorkExperience[];
  education: Education[];
}

function ScoreGauge({ score }: { score: number }) {
  const color = score < 40 ? "#ef4444" : score <= 70 ? "#eab308" : "#22c55e";
  const label = score < 40 ? "Gering" : score <= 70 ? "Mittel" : "Gut";
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative size-32">
      <svg aria-hidden="true" className="size-32 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" className="text-muted/20" strokeWidth="10" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={circumference * (1 - score / 100)}
          style={{ transition: "stroke-dashoffset 0.5s ease" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>{score}%</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

function KeywordList({ keywords, matched }: { keywords: string[]; matched: boolean }) {
  if (!keywords.length) return null;
  const displayed = matched ? keywords : keywords.slice(0, 10);
  return (
    <div>
      <p className="mb-2 text-sm font-medium">{matched ? "Übereinstimmende Keywords" : "Fehlende Keywords"}</p>
      <div className="flex flex-wrap gap-1.5">
        {displayed.map((word) => <span key={word} className={matched
          ? "inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400"
          : "inline-flex items-center rounded-full border border-red-300 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:border-red-700 dark:text-red-400"}>{word}</span>)}
        {displayed.length < keywords.length && <span className="self-center text-xs text-muted-foreground">+{keywords.length - displayed.length} weitere</span>}
      </div>
    </div>
  );
}

export function JobMatchScore({ jobDescriptionText, skills, workExperience, education }: JobMatchScoreProps) {
  const result = useMemo(() => calculateJobMatch(jobDescriptionText, skills, workExperience, education),
    [jobDescriptionText, skills, workExperience, education]);
  if (!jobDescriptionText.trim()) return null;
  return (
    <div className="space-y-4 rounded-lg border bg-card p-6">
      <h3 className="text-lg font-semibold">Job-Match-Score</h3>
      <div className="flex items-center gap-6">
        <ScoreGauge score={result.score} />
        <p className="flex-1 text-sm text-muted-foreground">
          {result.matchedKeywords.length} von {result.matchedKeywords.length + result.missingKeywords.length} Keywords stimmen überein
        </p>
      </div>
      <KeywordList keywords={result.matchedKeywords} matched />
      <KeywordList keywords={result.missingKeywords} matched={false} />
      {result.suggestions.length > 0 && <div>
        <p className="mb-2 text-sm font-medium">Vorschläge</p>
        <ul className="space-y-1">{result.suggestions.map((suggestion) =>
          <li key={suggestion} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span aria-hidden="true" className="mt-0.5 text-yellow-500">💡</span>{suggestion}
          </li>)}</ul>
      </div>}
    </div>
  );
}
