import { ExecutiveExperience } from "../sections/ExecutiveSections";
import { ExecutiveEducation } from "../sections/ExecutiveSections";
import { ExecutiveProjects } from "../sections/ExecutiveSections";
import { ExecutiveSkills } from "../sections/ExecutiveSections";
import { ExecutiveLanguages } from "../sections/ExecutiveSections";
import { ExecutiveCertificates } from "../sections/ExecutiveSections";
import { createExecutiveCVStyles } from "../styles/ExecutiveCV";
import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View, Image } = ReactPDF;
import type { CVProps } from "@/lib/export/pdf/types";

export function ExecutiveCV({ state, layout }: CVProps) {
  const pc = layout.primaryColor;
  const {
    workExperience,
    education,
    skills,
    languages,
    certificates,
    projects,
  } = state;
  const isMinimal = layout.headerStyle === "minimal";

  const s = createExecutiveCVStyles(layout);

  return (
    <Page size="A4" style={s.page} wrap>
      {/* Header */}
      <ExecutiveHeader state={state} layout={layout} s={s} />
      <View style={isMinimal ? s.headerDividerMinimal : s.headerDivider} />

      {/* Work Experience */}
      <ExecutiveExperience workExperience={workExperience} s={s} />

      {/* Education */}
      <ExecutiveEducation education={education} s={s} />

      {/* Projects */}
      <ExecutiveProjects projects={projects} s={s} pc={pc} />

      {/* Skills */}
      <ExecutiveSkills skills={skills} s={s} />

      {/* Languages */}
      <ExecutiveLanguages languages={languages} s={s} />

      {/* Certificates */}
      <ExecutiveCertificates certificates={certificates} s={s} />
    </Page>
  );
}

function ExecutiveHeader({ state, layout, s }: CVProps & { s: ReturnType<typeof createExecutiveCVStyles> }) {
  const personalData = state.personalData;
  const showPhoto = layout.showPhoto && personalData.photo;
  const isMinimal = layout.headerStyle === "minimal";
  return (
    <View style={s.header}>
      <View style={s.headerInfo}>
        <Text style={isMinimal ? s.nameMinimal : s.name}>
          {personalData.firstName} {personalData.lastName}
        </Text>
        <Text style={s.contactLine}>
          {[personalData.email, personalData.phone].filter(Boolean).join("  ·  ")}
        </Text>
        <Text style={s.contactLine}>
          {[
            personalData.address.street,
            [personalData.address.zip, personalData.address.city].filter(Boolean).join(" "),
          ]
            .filter(Boolean)
            .join(", ")}
        </Text>
        {personalData.linkedInUrl && (
          <Text style={s.contactLine}>{personalData.linkedInUrl}</Text>
        )}
      </View>
      {showPhoto && (
        <Image src={showPhoto} style={s.photo} />
      )}
    </View>
  );
}
