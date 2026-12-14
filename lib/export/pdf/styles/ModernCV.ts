import ReactPDF from "@react-pdf/renderer";
import type { LayoutConfig } from "@/types/layoutConfig";
import { getPdfFont as getFont } from "@/lib/export/fonts";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_BOTTOM } from "../constants";

const baseStyles = ReactPDF.StyleSheet.create({
  page: { lineHeight: 1.4, color: "#000000" },
  accentBar: { position: "absolute", top: 0, left: 0, bottom: 0, width: 6 },
  headerBg: { padding: `24 ${DIN_MARGIN_RIGHT} 20 ${DIN_MARGIN_LEFT}`, flexDirection: "row", alignItems: "center" },
  headerInfo: { flex: 1 },
  name: { color: "#ffffff" },
  headerSub: { color: "#ffffffcc", marginTop: 3 },
  photo: { width: 64, height: 64, borderRadius: 32, objectFit: "cover", marginLeft: 16, borderWidth: 2, borderColor: "#ffffff80" },
  body: { paddingLeft: DIN_MARGIN_LEFT, paddingRight: DIN_MARGIN_RIGHT, paddingTop: 16, paddingBottom: DIN_MARGIN_BOTTOM },
  section: { marginTop: 14 },
  sectionTitle: { borderBottomWidth: 1.5, paddingBottom: 3, marginBottom: 6 },
  entryRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 5 },
  entryTitle: { flex: 1 },
  entryDate: { color: "#718096", minWidth: 90, textAlign: "right" },
  entrySub: { color: "#718096", marginBottom: 2 },
  bullet: { paddingLeft: 12, marginBottom: 1 },
  text: { marginBottom: 2 },
  skillRow: { flexDirection: "row", flexWrap: "wrap", gap: 4, marginTop: 4 },
  skillBadge: { padding: "2 8", borderRadius: 3 },
  contactRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8, paddingTop: 8, borderTopWidth: 0.5, borderTopColor: "#ffffff40" },
  contactItem: { color: "#ffffffbb" }
});

export function createModernCVStyles(layout: LayoutConfig) {
  const font = getFont(layout.fontFamily);
  const fs = layout.fontSize;
  const pc = layout.primaryColor;
  const sc = layout.secondaryColor;
  return ReactPDF.StyleSheet.create({
    ...baseStyles,
    page: { ...baseStyles.page, fontFamily: font.regular, fontSize: fs },
    accentBar: { ...baseStyles.accentBar, backgroundColor: pc },
    headerBg: { ...baseStyles.headerBg, backgroundColor: pc },
    name: { ...baseStyles.name, fontSize: fs + 12, fontFamily: font.bold },
    headerSub: { ...baseStyles.headerSub, fontSize: fs - 1 },
    sectionTitle: { ...baseStyles.sectionTitle, fontSize: fs + 1, fontFamily: font.bold, color: pc, borderBottomColor: pc },
    entryTitle: { ...baseStyles.entryTitle, fontSize: fs, fontFamily: font.bold },
    entryDate: { ...baseStyles.entryDate, fontSize: fs - 2 },
    entrySub: { ...baseStyles.entrySub, fontSize: fs - 2 },
    bullet: { ...baseStyles.bullet, fontSize: fs - 1 },
    text: { ...baseStyles.text, fontSize: fs - 1 },
    skillBadge: { ...baseStyles.skillBadge, fontSize: fs - 2, backgroundColor: sc, color: pc },
    contactItem: { ...baseStyles.contactItem, fontSize: fs - 2 }
  });
}
