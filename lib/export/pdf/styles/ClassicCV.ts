import ReactPDF from "@react-pdf/renderer";
import type { LayoutConfig } from "@/types/layoutConfig";
import { getPdfFont as getFont } from "@/lib/export/fonts";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "../constants";

const baseStyles = ReactPDF.StyleSheet.create({
  page: { paddingLeft: DIN_MARGIN_LEFT, paddingRight: DIN_MARGIN_RIGHT, paddingTop: DIN_MARGIN_TOP, paddingBottom: DIN_MARGIN_BOTTOM, lineHeight: 1.4, color: "#000000" },
  header: { flexDirection: "row", marginBottom: 16, borderBottomWidth: 1, paddingBottom: 10 },
  headerCenter: { flexDirection: "column", alignItems: "center", marginBottom: 16, borderBottomWidth: 1, paddingBottom: 10 },
  headerInfo: { flex: 1 },
  name: {  },
  nameCenter: { textAlign: "center" },
  subtitle: { color: "#4a5568", marginTop: 3 },
  subtitleCenter: { color: "#4a5568", marginTop: 3, textAlign: "center" },
  photo: { width: 65, height: 80, objectFit: "cover", borderRadius: 3 },
  photoCenter: { width: 70, height: 70, borderRadius: 35, objectFit: "cover", marginBottom: 8 },
  section: { marginTop: 14, marginBottom: 2 },
  sectionTitle: { borderBottomWidth: 0.5, borderBottomColor: "#cbd5e0", paddingBottom: 3, marginBottom: 6 },
  entryRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 5 },
  entryTitle: { flex: 1 },
  entryDate: { color: "#718096", minWidth: 90, textAlign: "right" },
  entrySub: { color: "#718096", marginBottom: 2 },
  bullet: { paddingLeft: 12, marginBottom: 1 },
  text: { marginBottom: 2 },
  skillRow: { flexDirection: "row", flexWrap: "wrap", gap: 4, marginTop: 4 },
  skillBadge: { padding: "2 7", borderRadius: 3 }
});

export function createClassicCVStyles(layout: LayoutConfig) {
  const font = getFont(layout.fontFamily);
  const fs = layout.fontSize;
  const pc = layout.primaryColor;
  const sc = layout.secondaryColor;
  return ReactPDF.StyleSheet.create({
    ...baseStyles,
    page: { ...baseStyles.page, fontFamily: font.regular, fontSize: fs },
    header: { ...baseStyles.header, borderBottomColor: pc },
    headerCenter: { ...baseStyles.headerCenter, borderBottomColor: pc },
    name: { ...baseStyles.name, fontSize: fs + 10, fontFamily: font.bold, color: pc },
    nameCenter: { ...baseStyles.nameCenter, fontSize: fs + 10, fontFamily: font.bold, color: pc },
    subtitle: { ...baseStyles.subtitle, fontSize: fs - 1 },
    subtitleCenter: { ...baseStyles.subtitleCenter, fontSize: fs - 1 },
    sectionTitle: { ...baseStyles.sectionTitle, fontSize: fs + 1, fontFamily: font.bold, color: pc },
    entryTitle: { ...baseStyles.entryTitle, fontSize: fs, fontFamily: font.bold },
    entryDate: { ...baseStyles.entryDate, fontSize: fs - 2 },
    entrySub: { ...baseStyles.entrySub, fontSize: fs - 2 },
    bullet: { ...baseStyles.bullet, fontSize: fs - 1 },
    text: { ...baseStyles.text, fontSize: fs - 1 },
    skillBadge: { ...baseStyles.skillBadge, fontSize: fs - 2, backgroundColor: sc, color: pc }
  });
}
