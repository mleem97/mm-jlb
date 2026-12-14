import { AcademicEducation } from "../sections/AcademicSections";
import { AcademicProjects } from "../sections/AcademicSections";
import { AcademicExperience } from "../sections/AcademicSections";
import { AcademicCertificates } from "../sections/AcademicSections";
import { AcademicSkills } from "../sections/AcademicSections";
import { AcademicLanguages } from "../sections/AcademicSections";
import { createAcademicCVStyles } from "../styles/AcademicCV";
import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View, Image, Link } = ReactPDF;
import type { CVProps } from "@/lib/export/pdf/types";

export function AcademicCV({ state, layout }: CVProps) {
  const {
    workExperience,
    education,
    skills,
    languages,
    certificates,
    projects,
  } = state;

  const s = createAcademicCVStyles(layout);

  // Use first project description as research interests summary
  const researchSummary = projects.length > 0 ? projects[0].description : null;

  return (
    <Page size="A4" style={s.page} wrap>
      {/* Header / Personal Info */}
      <AcademicHeader state={state} layout={layout} s={s} />
      <View style={s.headerDivider} />

      {/* Research Interests */}
      {researchSummary && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Forschungsinteressen</Text>
          <Text style={s.text}>{researchSummary}</Text>
        </View>
      )}

      {/* Education */}
      <AcademicEducation education={education} s={s} />

      {/* Publications / Projects */}
      <AcademicProjects projects={projects} s={s} />

      {/* Work Experience — Akademische Laufbahn */}
      <AcademicExperience workExperience={workExperience} s={s} />

      {/* Certificates — Auszeichnungen & Zertifikate */}
      <AcademicCertificates certificates={certificates} s={s} />

      {/* Skills */}
      <AcademicSkills skills={skills} s={s} />

      {/* Languages */}
      <AcademicLanguages languages={languages} s={s} />
    </Page>
  );
}

function AcademicHeader({ state, layout, s }: CVProps & { s: ReturnType<typeof createAcademicCVStyles> }) {
  const personalData = state.personalData;
  const showPhoto = layout.showPhoto && personalData.photo;
  return (
    <View style={s.header}>
      <View style={s.headerInfo}>
        <Text style={s.name}>
          {personalData.firstName} {personalData.lastName}
        </Text>
        {state.jobPosting?.jobTitle && (
          <Text style={s.contactRow}>{state.jobPosting.jobTitle}</Text>
        )}
        <Text style={s.contactRow}>
          {[personalData.email, personalData.phone].filter(Boolean).join("  ·  ")}
        </Text>
        <Text style={s.contactRow}>
          {[
            personalData.address.street,
            [personalData.address.zip, personalData.address.city].filter(Boolean).join(" "),
          ]
            .filter(Boolean)
            .join(", ")}
        </Text>
        {personalData.linkedInUrl && (
          <Link src={personalData.linkedInUrl} style={s.link}>
            {personalData.linkedInUrl}
          </Link>
        )}
      </View>
      {showPhoto && (
        <Image src={showPhoto} style={s.photo} />
      )}
    </View>
  );
}
