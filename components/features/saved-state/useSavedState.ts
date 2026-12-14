import { useMemo, useSyncExternalStore } from "react";
import { z } from "zod";

const previewSchema = z.object({ state: z.object({
  personalData: z.object({ firstName: z.string().optional(), lastName: z.string().optional() }).optional(),
  workExperience: z.array(z.unknown()).optional(), education: z.array(z.unknown()).optional(),
  skills: z.array(z.unknown()).optional(),
  coverLetter: z.object({ introduction: z.string().optional(), mainBody: z.string().optional() }).nullish(),
  lastSaved: z.string().nullish(),
}) });

function readStorage() {
  try { return window.localStorage.getItem("application-storage"); } catch { return null; }
}
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  return () => { window.removeEventListener("storage", listener); };
}
const serverSnapshot = () => null;

export function savedStatePreview(raw: string | null, unknownUser: string, unknownDate: string) {
  if (!raw) return null;
  try {
    const parsed = previewSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return null;
    const state = parsed.data.state;
    const name = [state.personalData?.firstName, state.personalData?.lastName].filter(Boolean).join(" ");
    const hasContent = [name, state.workExperience?.length, state.education?.length, state.skills?.length,
      state.coverLetter?.introduction, state.coverLetter?.mainBody].some(Boolean);
    if (!hasContent) return null;
    const date = state.lastSaved ? new Date(state.lastSaved) : null;
    return {
      name: name.length > 0 ? name : unknownUser,
      date: date && Number.isFinite(date.getTime()) ? date.toLocaleString("de-DE", {
        day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
      }) : unknownDate,
    };
  } catch { return null; }
}

export function useSavedState(unknownUser: string, unknownDate: string) {
  const raw = useSyncExternalStore(subscribe, readStorage, serverSnapshot);
  return useMemo(() => savedStatePreview(raw, unknownUser, unknownDate), [raw, unknownUser, unknownDate]);
}
