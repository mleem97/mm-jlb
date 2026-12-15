import { StandardExperience } from "../sections/StandardSections";
import { StandardEducation } from "../sections/StandardSections";
import { StandardSkills } from "../sections/StandardSections";
import { StandardLanguages } from "../sections/StandardSections";
import { StandardCertificates } from "../sections/StandardSections";
import { StandardProjects } from "../sections/StandardSections";
import { createModernCVStyles } from "../styles/ModernCV";
import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View, Image } = ReactPDF;
import type { CVProps } from "@/lib/export/pdf/types";
import { DIN_MARGIN_LEFT, DIN_MARGIN_RIGHT } from "@/lib/export/pdf/constants";

export function ModernCV({ state, layout }: CVProps) {
  const pc = layout.primaryColor;
  const {
    workExperience,
    education,
    skills,
    languages,
    certificates,
    projects,
  } = state;

  const s = createModernCVStyles(layout);

  return (
    <Page size="A4" style={s.page} wrap>
      {/* Accent Bar */}
      <View style={s.accentBar} fixed />

      {/* Colored Header */}
      <ModernHeader state={state} layout={layout} s={s} />

      {/* Body */}
      <View style={s.body}>
        {/* Work Experience */}
        <StandardExperience workExperience={workExperience} s={s} />

        {/* Education */}
        <StandardEducation education={education} s={s} />

        {/* Skills */}
        <StandardSkills skills={skills} s={s} />

        {/* Languages */}
        <StandardLanguages languages={languages} s={s} />

        {/* Certificates */}
        <StandardCertificates certificates={certificates} s={s} />

        {/* Projects */}
        <StandardProjects projects={projects} s={s} pc={pc} />
      </View>
    </Page>
  );
}

function ModernHeader({ state, layout, s }: CVProps & { s: ReturnType<typeof createModernCVStyles> }) {
  const personalData = state.personalData;
  const fs = layout.fontSize;
  const showPhoto = layout.showPhoto && personalData.photo;
  const isMinimal = layout.headerStyle === "minimal";
  return (
    <View style={isMinimal ? { ...s.headerBg, padding: `12 ${DIN_MARGIN_RIGHT} 10 ${DIN_MARGIN_LEFT}` } : s.headerBg}>
      <View style={s.headerInfo}>
        <Text style={isMinimal ? { ...s.name, fontSize: fs + 4 } : s.name}>
          {personalData.firstName} {personalData.lastName}
        </Text>
        {!isMinimal && state.jobPosting?.jobTitle && (
          <Text style={s.headerSub}>
            {state.jobPosting.jobTitle}
          </Text>
        )}
        {isMinimal ? (
          <Text style={{ ...s.contactItem, marginTop: 4 }}>
            {[personalData.email, personalData.phone, personalData.address.city].filter(Boolean).join(" · ")}
          </Text>
        ) : (
          <ModernContact personalData={personalData} s={s} />
        )}
      </View>
      {showPhoto && (
        <Image src={showPhoto} style={isMinimal ? { ...s.photo, width: 48, height: 48, borderRadius: 24 } : s.photo} />
      )}
    </View>
  );
}

function ModernContact({ personalData, s }: { personalData: CVProps["state"]["personalData"]; s: ReturnType<typeof createModernCVStyles> }) {
  return (
    <View style={s.contactRow}>
      {personalData.email && (
        <Text style={s.contactItem}>{personalData.email}</Text>
      )}
      {personalData.phone && (
        <Text style={s.contactItem}>{personalData.phone}</Text>
      )}
      {personalData.address.city && (
        <Text style={s.contactItem}>
          {personalData.address.zip} {personalData.address.city}
        </Text>
      )}
      {personalData.linkedInUrl && (
        <Text style={s.contactItem}>
          {personalData.linkedInUrl}
        </Text>
      )}
    </View>
  );
}
