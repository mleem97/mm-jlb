import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View, Image, StyleSheet } = ReactPDF;
import { getPdfFont as getFont } from "@/lib/export/fonts";
import type { CoverPageProps } from "@/lib/export/pdf/types";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT, DIN_MARGIN_TOP, DIN_MARGIN_BOTTOM } from "@/lib/export/pdf/constants";

const coverPageStyles = StyleSheet.create({
  page: {
    paddingLeft: DIN_MARGIN_LEFT,
    paddingRight: DIN_MARGIN_RIGHT,
    paddingTop: DIN_MARGIN_TOP,
    paddingBottom: DIN_MARGIN_BOTTOM,
    fontFamily: "Helvetica",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  photo: {
    width: 120,
    height: 160,
    objectFit: "cover",
    marginBottom: 24,
    border: "1pt solid #ccc",
  },
  title: { fontSize: 36, marginBottom: 10, letterSpacing: 2, textTransform: "uppercase", fontFamily: "Helvetica-Bold" },
  subtitle: { fontSize: 18, color: "#666666", marginBottom: 40 },
  line: { width: 60, height: 2, marginBottom: 40, backgroundColor: "#333333" },
  name: { fontSize: 14, marginBottom: 4, fontFamily: "Helvetica-Bold" },
  detail: {
    fontSize: 12,
    color: "#333333",
    marginBottom: 3,
    textAlign: "center",
    lineHeight: 1.6,
  },
});

export function CoverPageSection({ personalData, jobPosting, layout }: CoverPageProps) {
  const font = getFont(layout.fontFamily);
  return (
    <Page
      size="A4"
      style={{
        ...coverPageStyles.page,
        fontFamily: font.regular,
        fontSize: layout.fontSize,
      }}
    >
      <View style={coverPageStyles.center}>
        <CoverPageHeading
          personalData={personalData}
          jobPosting={jobPosting}
          layout={layout}
          font={font}
        />
        <CoverPageContact
          personalData={personalData}
          jobPosting={jobPosting}
          font={font}
        />
        <Text style={{ ...coverPageStyles.detail, marginTop: 30, fontSize: 10 }}>
          Anlagen:{"\n"}Lebenslauf{"\n"}Zeugnisse
        </Text>
      </View>
    </Page>
  );
}

function CoverPageHeading({ personalData, jobPosting, layout, font }: CoverPageProps & { font: ReturnType<typeof getFont> }) {
  return (
    <>
      <Text
        style={{
          ...coverPageStyles.title,
          fontFamily: font.bold,
          color: layout.primaryColor,
        }}
      >
        Bewerbung
      </Text>
      {jobPosting?.jobTitle && (
        <Text style={{ ...coverPageStyles.subtitle, color: layout.secondaryColor }}>
          als {jobPosting.jobTitle}
        </Text>
      )}
      {personalData.photo && layout.showPhoto && (
        <Image src={personalData.photo} style={coverPageStyles.photo} />
      )}
      <View
        style={{
          ...coverPageStyles.line,
          backgroundColor: layout.primaryColor,
        }}
      />
    </>
  );
}

function CoverPageContact({ personalData, jobPosting, font }: Pick<CoverPageProps, "personalData" | "jobPosting"> & { font: ReturnType<typeof getFont> }) {
  const fullName = `${personalData.firstName} ${personalData.lastName}`;
  return (
    <>
      <Text
        style={{ ...coverPageStyles.name, fontFamily: font.bold }}
      >
        {fullName}
      </Text>
      {personalData.address.street && (
        <Text style={coverPageStyles.detail}>
          {personalData.address.street}
        </Text>
      )}
      {(personalData.address.zip || personalData.address.city) && (
        <Text style={coverPageStyles.detail}>
          {personalData.address.zip} {personalData.address.city}
        </Text>
      )}
      {personalData.phone && (
        <Text style={coverPageStyles.detail}>Tel.: {personalData.phone}</Text>
      )}
      {personalData.email && (
        <Text style={coverPageStyles.detail}>E-Mail: {personalData.email}</Text>
      )}
      {jobPosting?.companyName && (
        <Text style={{ ...coverPageStyles.detail, marginTop: 30, fontFamily: font.bold }}>
          bei {jobPosting.companyName}
        </Text>
      )}
    </>
  );
}
