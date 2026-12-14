import ReactPDF from "@react-pdf/renderer";
import type { LayoutConfig } from "@/types/layoutConfig";
import { getPdfFont as getFont } from "@/lib/export/fonts";
import { DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "../constants";

const baseStyles = ReactPDF.StyleSheet.create({
  page: { lineHeight: 1.4, color: "#000000" },
  wrapper: { flexDirection: "row", minHeight: "100%" },
  sidebar: { color: "#ffffff", padding: "30 16 30 16" },
  sidebarPhoto: { width: 90, height: 90, borderRadius: 45, objectFit: "cover", alignSelf: "center", marginBottom: 16, borderWidth: 3, borderColor: "#ffffff50" },
  sidebarName: { color: "#ffffff", textAlign: "center", marginBottom: 4 },
  sidebarTitle: { color: "#ffffffcc", textAlign: "center", marginBottom: 16 },
  sidebarSectionTitle: { color: "#ffffff", textTransform: "uppercase", letterSpacing: 1.5, marginTop: 14, marginBottom: 5, borderBottomWidth: 1, borderBottomColor: "#ffffff40", paddingBottom: 3 },
  sidebarText: { color: "#ffffffdd", marginBottom: 2 },
  sidebarSkillRow: { marginBottom: 4 },
  sidebarSkillName: { color: "#ffffff", marginBottom: 1 },
  sidebarSkillBar: { height: 4, backgroundColor: "#ffffff30", borderRadius: 2 },
  sidebarSkillFill: { height: 4, backgroundColor: "#ffffff", borderRadius: 2 },
  main: { flex: 1, paddingLeft: 24, paddingRight: DIN_MARGIN_RIGHT, paddingTop: DIN_MARGIN_TOP, paddingBottom: DIN_MARGIN_BOTTOM },
  section: { marginTop: 14 },
  sectionTitle: { textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 6, borderBottomWidth: 2, paddingBottom: 3 },
  entryRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 5 },
  entryTitle: { flex: 1 },
  entryDate: { color: "#718096", minWidth: 80, textAlign: "right" },
  entrySub: { color: "#718096", marginBottom: 2 },
  bullet: { paddingLeft: 10, marginBottom: 1 },
  text: { marginBottom: 2 },
  techRow: { flexDirection: "row", flexWrap: "wrap", gap: 3, marginTop: 3 },
  techBadge: { padding: "2 6", borderRadius: 8 }
});

export function createCreativeCVStyles(layout: LayoutConfig) {
  const font = getFont(layout.fontFamily);
  const fs = layout.fontSize;
  const sidebarWidth = layout.headerStyle === "minimal" ? 130 : 170;
  const pc = layout.primaryColor;
  const sc = layout.secondaryColor;
  return ReactPDF.StyleSheet.create({
    ...baseStyles,
    page: { ...baseStyles.page, fontFamily: font.regular, fontSize: fs },
    sidebar: { ...baseStyles.sidebar, width: sidebarWidth, backgroundColor: pc },
    sidebarName: { ...baseStyles.sidebarName, fontSize: fs + 4, fontFamily: font.bold },
    sidebarTitle: { ...baseStyles.sidebarTitle, fontSize: fs - 1 },
    sidebarSectionTitle: { ...baseStyles.sidebarSectionTitle, fontSize: fs - 1, fontFamily: font.bold },
    sidebarText: { ...baseStyles.sidebarText, fontSize: fs - 2 },
    sidebarSkillName: { ...baseStyles.sidebarSkillName, fontSize: fs - 2 },
    sectionTitle: { ...baseStyles.sectionTitle, fontSize: fs + 1, fontFamily: font.bold, color: pc, borderBottomColor: pc },
    entryTitle: { ...baseStyles.entryTitle, fontSize: fs, fontFamily: font.bold },
    entryDate: { ...baseStyles.entryDate, fontSize: fs - 2 },
    entrySub: { ...baseStyles.entrySub, fontSize: fs - 2 },
    bullet: { ...baseStyles.bullet, fontSize: fs - 1 },
    text: { ...baseStyles.text, fontSize: fs - 1 },
    techBadge: { ...baseStyles.techBadge, fontSize: fs - 3, backgroundColor: sc, color: pc }
  });
}
