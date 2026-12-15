import ReactPDF from "@react-pdf/renderer";
import type { LayoutConfig } from "@/types/layoutConfig";
import { getPdfFont as getFont } from "@/lib/export/fonts";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "../constants";

const baseStyles = ReactPDF.StyleSheet.create({
  page: { paddingLeft: DIN_MARGIN_LEFT, paddingRight: DIN_MARGIN_RIGHT, paddingTop: DIN_MARGIN_TOP, paddingBottom: DIN_MARGIN_BOTTOM, lineHeight: 1.4, color: "#0f172a" },
  header: { marginBottom: 12, borderBottomWidth: 2, paddingBottom: 8 },
  name: {  },
  subtitle: { marginTop: 2 },
  contact: { color: "#475569", marginTop: 4 },
  linkText: { marginTop: 2 },
  section: { marginTop: 12, marginBottom: 4 },
  sectionTitle: { textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6, borderBottomWidth: 1, borderBottomColor: "#cbd5e0", paddingBottom: 3 },
  techCategory: { flexDirection: "row", marginBottom: 3 },
  techLabel: { minWidth: 80 },
  techList: { color: "#1e293b", flex: 1 },
  projectHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  projectTitle: { color: "#1e293b" },
  projectDate: { color: "#64748b" },
  projectDesc: { color: "#475569", marginBottom: 2, paddingLeft: 8 },
  projectTech: { marginBottom: 2, paddingLeft: 8 },
  projectUrl: { marginBottom: 4, paddingLeft: 8 },
  entryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  entryTitle: { color: "#1e293b", flex: 1 },
  entryDate: { color: "#64748b", minWidth: 90, textAlign: "right" },
  entrySub: { color: "#64748b", marginBottom: 2 },
  bullet: { paddingLeft: 12, marginBottom: 1, color: "#334155" },
  certRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 3 },
  certName: { flex: 1 },
  certDate: { color: "#64748b" },
  certOrg: { color: "#64748b", paddingLeft: 8 }
});

export function createTechCVStyles(layout: LayoutConfig) {
  const font = getFont(layout.fontFamily);
  const fs = layout.fontSize;
  const pc = layout.primaryColor;
  const sc = layout.secondaryColor;
  return ReactPDF.StyleSheet.create({
    ...baseStyles,
    page: { ...baseStyles.page, fontFamily: font.regular, fontSize: fs },
    header: { ...baseStyles.header, borderBottomColor: pc },
    name: { ...baseStyles.name, fontSize: fs + 8, fontFamily: font.bold, color: pc },
    subtitle: { ...baseStyles.subtitle, fontSize: fs + 1, color: sc },
    contact: { ...baseStyles.contact, fontSize: fs - 1 },
    linkText: { ...baseStyles.linkText, fontSize: fs - 1, color: pc },
    sectionTitle: { ...baseStyles.sectionTitle, fontSize: fs + 2, fontFamily: font.bold, color: pc },
    techLabel: { ...baseStyles.techLabel, fontSize: fs - 1, fontFamily: font.bold, color: sc },
    techList: { ...baseStyles.techList, fontSize: fs - 1 },
    projectTitle: { ...baseStyles.projectTitle, fontSize: fs, fontFamily: font.bold },
    projectDate: { ...baseStyles.projectDate, fontSize: fs - 2 },
    projectDesc: { ...baseStyles.projectDesc, fontSize: fs - 1 },
    projectTech: { ...baseStyles.projectTech, fontSize: fs - 2, color: pc },
    projectUrl: { ...baseStyles.projectUrl, fontSize: fs - 2, color: pc },
    entryTitle: { ...baseStyles.entryTitle, fontSize: fs, fontFamily: font.bold },
    entryDate: { ...baseStyles.entryDate, fontSize: fs - 2 },
    entrySub: { ...baseStyles.entrySub, fontSize: fs - 1 },
    bullet: { ...baseStyles.bullet, fontSize: fs - 1 },
    certName: { ...baseStyles.certName, fontSize: fs - 1, fontFamily: font.bold },
    certDate: { ...baseStyles.certDate, fontSize: fs - 2 },
    certOrg: { ...baseStyles.certOrg, fontSize: fs - 2 }
  });
}
