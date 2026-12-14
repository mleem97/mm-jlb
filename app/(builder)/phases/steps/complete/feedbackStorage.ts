const KEY = "jlb:builder:feedback:v1";
const LEGACY_KEY = "jlb-builder-feedback";
const EVENT = "jlb:builder:feedback-changed";
let memoryRating = 0;

export function readFeedback() {
  try {
    const value = Number(localStorage.getItem(KEY) ?? localStorage.getItem(LEGACY_KEY));
    return Number.isInteger(value) && value >= 1 && value <= 5 ? value : memoryRating;
  } catch {
    return memoryRating;
  }
}

export function writeFeedback(value: number) {
  if (!Number.isInteger(value) || value < 1 || value > 5) return;
  memoryRating = value;
  try {
    localStorage.setItem(KEY, String(value));
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    // The local rating still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeFeedback(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === KEY || event.key === LEGACY_KEY) {
      memoryRating = 0;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, listener);
  };
}
