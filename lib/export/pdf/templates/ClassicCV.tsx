import { ClassicHeader } from "../ClassicHeader";
import { StandardExperience } from "../sections/StandardSections";
import { StandardEducation } from "../sections/StandardSections";
import { StandardSkills } from "../sections/StandardSections";
import { StandardLanguages } from "../sections/StandardSections";
import { StandardCertificates } from "../sections/StandardSections";
import { StandardProjects } from "../sections/StandardSections";
import { createClassicCVStyles } from "../styles/ClassicCV";
import ReactPDF from "@react-pdf/renderer";
const { Page } = ReactPDF;
import type { CVProps } from "@/lib/export/pdf/types";

export function ClassicCV({ state, layout }: CVProps) {
  const pc = layout.primaryColor;
  const {
    workExperience,
    education,
    skills,
    languages,
    certificates,
    projects,
  } = state;

  const s = createClassicCVStyles(layout);


  return (
    <Page size="A4" style={s.page} wrap>
      {/* Header */}
      <ClassicHeader state={state} layout={layout} s={s} />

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
    </Page>
  );
}
