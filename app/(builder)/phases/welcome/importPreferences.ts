export function rememberImportMode(mode: "new" | "import", source?: string): boolean {
  try {
    localStorage.setItem("jlb:builder:mode", mode);
    if (source) localStorage.setItem("jlb:builder:import:source", source);
    else localStorage.removeItem("jlb:builder:import:source");
    if (mode === "new") {
      localStorage.removeItem("jlb:builder:payload");
      localStorage.removeItem("jlb:builder:payload:v1");
    }
    return true;
  } catch {
    return false;
  }
}
