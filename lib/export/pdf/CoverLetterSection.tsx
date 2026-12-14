import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View } = ReactPDF;
import { getPdfFont as getFont } from "@/lib/export/fonts";
import type { CoverLetterProps } from "@/lib/export/pdf/types";
import { clStyles } from "./styles/coverLetter";
import { LetterSender, LetterRecipient } from "./LetterAddress";



export function CoverLetterSection({
  personalData,
  coverLetter,
  coverLetterMeta,
  jobPosting,
  layout,
}: CoverLetterProps) {
  const font = getFont(layout.fontFamily);
  const fullName = `${personalData.firstName} ${personalData.lastName}`;
  const today = new Date().toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const letterText = coverLetter.fullText
    ? coverLetter.fullText
    : [coverLetter.introduction, coverLetter.mainBody, coverLetter.closing]
        .filter(Boolean)
        .join("\n\n");

  const subject = jobPosting?.jobTitle
    ? `Bewerbung als ${jobPosting.jobTitle}${jobPosting.referenceNumber ? ` – Referenznummer: ${jobPosting.referenceNumber}` : ""}`
    : "Bewerbung";

  return (
    <Page
      size="A4"
      style={{
        ...clStyles.page,
        fontFamily: font.regular,
        fontSize: layout.fontSize,
        lineHeight: 1.4,
      }}
    >
      {/* Sender in header (top right) - DIN 5008 */}
      <LetterSender personalData={personalData} font={font} fullName={fullName} />

      {/* Address block (for window envelope) - DIN 5008 position */}
      <LetterRecipient personalData={personalData} font={font} fullName={fullName} jobPosting={jobPosting} />

      {/* Date - DIN 5008: right-aligned, below address block */}
      <Text style={{ ...clStyles.date, fontFamily: font.regular }}>
        {personalData.address.city ? `${personalData.address.city}, ` : ""}
        {today}
      </Text>

      {/* Subject - bold, DIN 5008 */}
      <Text style={{ ...clStyles.subject, fontFamily: font.bold, fontSize: layout.fontSize + 1 }}>
        {subject}
      </Text>

      {/* Salutation */}
      <Text style={{ ...clStyles.body, fontFamily: font.regular, fontSize: layout.fontSize }}>
        {jobPosting?.contactPerson
          ? `Sehr geehrte/r ${jobPosting.contactPerson},`
          : "Sehr geehrte Damen und Herren,"}
      </Text>

      {/* Body paragraphs */}
      {letterText
        .split("\n")
        .filter((p) => p.trim().length > 0)
        .map((p, i) => (
          <Text key={`cl-p-${i}`} style={{ ...clStyles.body, fontSize: layout.fontSize }}>
            {p}
          </Text>
        ))}

      {/* Closing with metadata */}
      {(coverLetterMeta?.entryDate || coverLetterMeta?.salaryExpectation) && (
        <Text style={{ ...clStyles.body, fontSize: layout.fontSize }}>
          {[
            coverLetterMeta?.salaryExpectation
              ? `Meine Gehaltsvorstellung liegt bei ${coverLetterMeta.salaryExpectation}.`
              : "",
            coverLetterMeta?.entryDate
              ? `Ich stehe Ihnen ab dem ${coverLetterMeta.entryDate} zur Verfügung.`
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
        </Text>
      )}

      {/* Signature */}
      <View style={clStyles.signature}>
        <Text style={{ fontSize: layout.fontSize }}>Mit freundlichen Grüßen</Text>
        <Text style={{ marginTop: 42, fontFamily: font.bold, fontSize: layout.fontSize + 4 }}>
          {fullName}
        </Text>
      </View>

      {/* Attachments */}
      <View style={clStyles.attachments}>
        <Text style={{ fontSize: layout.fontSize - 1 }}>Anlagen</Text>
      </View>
    </Page>
  );
}
