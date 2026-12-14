import { TechSkills } from "../sections/TechSections";
import { TechProjects } from "../sections/TechSections";
import { TechExperience } from "../sections/TechSections";
import { TechEducation } from "../sections/TechSections";
import { TechCertificates } from "../sections/TechSections";
import { TechLanguages } from "../sections/TechSections";
import { createTechCVStyles } from "../styles/TechCV";
import { categorizeTechSkills } from "../categorizeTechSkills";
import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View } = ReactPDF;
import type { CVProps } from "@/lib/export/pdf/types";

export function TechCV({ state, layout }: CVProps) {
  const {
    workExperience,
    education,
    skills,
    languages,
    certificates,
    projects,
  } = state;

  // Helper: Categorize skills into tech groups

  const techStack = categorizeTechSkills(skills);

  const s = createTechCVStyles(layout);

  return (
    <Page size="A4" style={s.page} wrap>
      {/* Header */}
      <TechHeader state={state} layout={layout} s={s} />

      {/* Tech Stack Section - FIRST! */}
      <TechSkills skills={skills} s={s} techStack={techStack} />

      {/* Projects Section - BEFORE Work Experience! */}
      <TechProjects projects={projects} s={s} />

      {/* Professional Experience */}
      <TechExperience workExperience={workExperience} s={s} />

      {/* Education */}
      <TechEducation education={education} s={s} />

      {/* Certifications - Separate Section */}
      <TechCertificates certificates={certificates} s={s} />

      {/* Languages */}
      <TechLanguages languages={languages} s={s} />
    </Page>
  );
}

function TechHeader({ state, layout, s }: CVProps & { s: ReturnType<typeof createTechCVStyles> }) {
  const personalData = state.personalData;
  const fs = layout.fontSize;
  const isMinimal = layout.headerStyle === "minimal";
  return (
    <View style={isMinimal ? { ...s.header, paddingBottom: 5, marginBottom: 8 } : s.header}>
      <Text style={isMinimal ? { ...s.name, fontSize: fs + 2 } : s.name}>
        {personalData.firstName} {personalData.lastName}
      </Text>
      {!isMinimal && state.jobPosting?.jobTitle && (
        <Text style={s.subtitle}>{state.jobPosting.jobTitle}</Text>
      )}
      <Text style={s.contact}>
        {[personalData.email, personalData.phone]
          .filter(Boolean)
          .join(" • ")}
      </Text>
      {!isMinimal && (personalData.linkedInUrl || personalData.portfolioUrl) && (
        <Text style={s.linkText}>
          {[personalData.linkedInUrl, personalData.portfolioUrl]
            .filter(Boolean)
            .join(" • ")}
        </Text>
      )}
    </View>
  );
}
