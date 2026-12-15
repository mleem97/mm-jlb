import ReactPDF from "@react-pdf/renderer";
import type { LayoutConfig } from "@/types/layoutConfig";
import { getPdfFont as getFont } from "@/lib/export/fonts";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "../constants";

const baseStyles = ReactPDF.StyleSheet.create({
  page: { paddingLeft: DIN_MARGIN_LEFT, paddingRight: DIN_MARGIN_RIGHT, paddingTop: DIN_MARGIN_TOP, paddingBottom: DIN_MARGIN_BOTTOM, lineHeight: 1.4, color: "#1a202c" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 },
  headerInfo: { flex: 1 },
  name: { marginBottom: 4 },
  contactRow: { color: "#4a5568", marginBottom: 1.5 },
  photo: { width: 55, height: 70, objectFit: "cover", marginLeft: 16 },
  headerDivider: { borderBottomWidth: 2, marginTop: 8, marginBottom: 14 },
  section: { marginTop: 12, marginBottom: 2 },
  sectionTitle: { borderBottomWidth: 2, paddingBottom: 2, marginBottom: 6 },
  entryBlock: { marginTop: 5, marginBottom: 3 },
  entryTitle: { color: "#1a202c" },
  entryDate: { color: "#4a5568", marginBottom: 1 },
  entrySub: { color: "#4a5568", marginBottom: 2 },
  bullet: { paddingLeft: 12, marginBottom: 1 },
  text: { marginBottom: 2 },
  pubEntry: { marginTop: 4, marginBottom: 3 },
  pubTitle: { color: "#1a202c" },
  pubMeta: { color: "#4a5568", marginBottom: 1 },
  pubDesc: { color: "#2d3748", marginBottom: 1 },
  link: {  },
  inlineText: { color: "#2d3748", marginTop: 3 },
  skillRow: { flexDirection: "row", flexWrap: "wrap", gap: 3, marginTop: 3 },
  skillBadge: { padding: "2 6", borderRadius: 2 }
});

export function createAcademicCVStyles(layout: LayoutConfig) {
  const font = getFont(layout.fontFamily);
  const fs = layout.fontSize;
  const pc = layout.primaryColor;
  return ReactPDF.StyleSheet.create({
    ...baseStyles,
    page: { ...baseStyles.page, fontFamily: font.regular, fontSize: fs },
    name: { ...baseStyles.name, fontSize: fs + 10, fontFamily: font.bold, color: pc },
    contactRow: { ...baseStyles.contactRow, fontSize: fs - 2 },
    headerDivider: { ...baseStyles.headerDivider, borderBottomColor: pc },
    sectionTitle: { ...baseStyles.sectionTitle, fontSize: fs + 1, fontFamily: font.bold, color: pc, borderBottomColor: pc },
    entryTitle: { ...baseStyles.entryTitle, fontSize: fs, fontFamily: font.bold },
    entryDate: { ...baseStyles.entryDate, fontSize: fs - 2 },
    entrySub: { ...baseStyles.entrySub, fontSize: fs - 1 },
    bullet: { ...baseStyles.bullet, fontSize: fs - 1 },
    text: { ...baseStyles.text, fontSize: fs - 1 },
    pubTitle: { ...baseStyles.pubTitle, fontSize: fs, fontFamily: font.bold },
    pubMeta: { ...baseStyles.pubMeta, fontSize: fs - 2 },
    pubDesc: { ...baseStyles.pubDesc, fontSize: fs - 1 },
    link: { ...baseStyles.link, fontSize: fs - 2, color: pc },
    inlineText: { ...baseStyles.inlineText, fontSize: fs - 1 },
    skillBadge: { ...baseStyles.skillBadge, backgroundColor: layout.secondaryColor, fontSize: fs - 2, color: pc }
  });
}
