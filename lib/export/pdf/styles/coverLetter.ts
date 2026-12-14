import ReactPDF from "@react-pdf/renderer";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "../constants";
const { StyleSheet } = ReactPDF;

export const clStyles = StyleSheet.create({
  page: {
    paddingLeft: DIN_MARGIN_LEFT,
    paddingRight: DIN_MARGIN_RIGHT,
    paddingTop: DIN_MARGIN_TOP,
    paddingBottom: DIN_MARGIN_BOTTOM,
    fontFamily: "Helvetica",
    fontSize: 11,
    lineHeight: 1.4,
  },
  senderHeader: {
    textAlign: "right",
    fontSize: 10,
    lineHeight: 1.4,
    marginBottom: 14,
    color: "#555555",
  },
  // Adressfeld nach DIN 5008: Position 45mm von oben, 25mm von links
  addressBlock: {
    position: "absolute",
    top: 127.56, // 45mm from top
    left: DIN_MARGIN_LEFT,
    width: 240.95, // 85mm
    height: 113.39, // 40mm
  },
  senderSmall: {
    fontSize: 7,
    textDecoration: "underline",
    marginBottom: 14,
    color: "#333333",
  },
  recipient: { fontSize: 11, lineHeight: 1.4 },
  date: {
    textAlign: "right",
    fontSize: 11,
    marginTop: 170, // Damit es unterhalb des Adressfelds ist
    marginBottom: 56,
  },
  subject: { fontSize: 12, marginBottom: 20, fontFamily: "Helvetica-Bold" },
  body: {
    fontSize: 11,
    lineHeight: 1.4,
    marginBottom: 11,
    textAlign: "left",
  },
  signature: { marginTop: 42, fontSize: 11 },
  attachments: { marginTop: 42, fontSize: 10, fontFamily: "Helvetica-Bold" },
});
