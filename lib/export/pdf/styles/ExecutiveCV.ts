import ReactPDF from "@react-pdf/renderer";
import type { LayoutConfig } from "@/types/layoutConfig";
import { getPdfFont as getFont } from "@/lib/export/fonts";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "../constants";

const baseStyles = ReactPDF.StyleSheet.create({
  page: { paddingLeft: DIN_MARGIN_LEFT, paddingRight: DIN_MARGIN_RIGHT, paddingTop: DIN_MARGIN_TOP, paddingBottom: DIN_MARGIN_BOTTOM, lineHeight: 1.5, color: "#333333" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  headerInfo: { flex: 1 },
  name: { letterSpacing: 1.5, marginBottom: 4 },
  nameMinimal: { letterSpacing: 1, marginBottom: 2 },
  contactLine: { color: "#666666", letterSpacing: 0.3, marginBottom: 2 },
  headerDivider: { borderBottomWidth: 1, marginTop: 10, marginBottom: 18 },
  headerDividerMinimal: { borderBottomWidth: 0.5, borderBottomColor: "#cccccc", marginTop: 6, marginBottom: 12 },
  photo: { width: 60, height: 75, objectFit: "cover", marginLeft: 20 },
  section: { marginTop: 16, marginBottom: 2 },
  sectionTitle: { textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 },
  sectionUnderline: { borderBottomWidth: 0.75, marginBottom: 8, width: 50 },
  entryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginTop: 8 },
  entryTitle: { color: "#1a1a1a", flex: 1 },
  entryDate: { color: "#888888", minWidth: 95, textAlign: "right" },
  entrySub: { color: "#666666", marginBottom: 3 },
  bullet: { paddingLeft: 12, marginBottom: 1.5, color: "#444444" },
  text: { marginBottom: 2, color: "#444444" },
  inlineText: { color: "#444444", marginTop: 4 }
});

export function createExecutiveCVStyles(layout: LayoutConfig) {
  const font = getFont(layout.fontFamily);
  const fs = layout.fontSize;
  const pc = layout.primaryColor;
  return ReactPDF.StyleSheet.create({
    ...baseStyles,
    page: { ...baseStyles.page, fontFamily: font.regular, fontSize: fs },
    name: { ...baseStyles.name, fontSize: fs + 12, fontFamily: font.bold, color: pc },
    nameMinimal: { ...baseStyles.nameMinimal, fontSize: fs + 6, fontFamily: font.bold, color: pc },
    contactLine: { ...baseStyles.contactLine, fontSize: fs - 2 },
    headerDivider: { ...baseStyles.headerDivider, borderBottomColor: pc },
    sectionTitle: { ...baseStyles.sectionTitle, fontSize: fs - 1, fontFamily: font.bold, color: pc },
    sectionUnderline: { ...baseStyles.sectionUnderline, borderBottomColor: pc },
    entryTitle: { ...baseStyles.entryTitle, fontSize: fs, fontFamily: font.bold },
    entryDate: { ...baseStyles.entryDate, fontSize: fs - 2 },
    entrySub: { ...baseStyles.entrySub, fontSize: fs - 1 },
    bullet: { ...baseStyles.bullet, fontSize: fs - 1 },
    text: { ...baseStyles.text, fontSize: fs - 1 },
    inlineText: { ...baseStyles.inlineText, fontSize: fs - 1 }
  });
}
