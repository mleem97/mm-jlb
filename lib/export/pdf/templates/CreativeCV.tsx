import { StandardExperience } from "../sections/StandardSections";
import { StandardEducation } from "../sections/StandardSections";
import { StandardCertificates } from "../sections/StandardSections";
import { CreativeSkills } from "../sections/CreativeSections";
import { CreativeLanguages } from "../sections/CreativeSections";
import { CreativeProjects } from "../sections/CreativeSections";
import { createCreativeCVStyles } from "../styles/CreativeCV";
import ReactPDF from "@react-pdf/renderer";
const { Page, Text, View, Image } = ReactPDF;
import type { CVProps } from "@/lib/export/pdf/types";

export function CreativeCV({ state, layout }: CVProps) {
  const pc = layout.primaryColor;
  const {
    workExperience,
    education,
    certificates,
    projects,
  } = state;

  const s = createCreativeCVStyles(layout);

  return (
    <Page size="A4" style={s.page} wrap>
      <View style={s.wrapper}>
        {/* ── Sidebar ── */}
        <CreativeSidebar state={state} layout={layout} s={s} />

        {/* ── Main Content ── */}
        <View style={s.main}>
          {/* Work Experience */}
          <StandardExperience workExperience={workExperience} s={s} />

          {/* Education */}
          <StandardEducation education={education} s={s} />

          {/* Certificates */}
          <StandardCertificates certificates={certificates} s={s} />

          {/* Projects */}
          <CreativeProjects projects={projects} s={s} pc={pc} />
        </View>
      </View>
    </Page>
  );
}

function CreativeSidebar({ state, layout, s }: CVProps & { s: ReturnType<typeof createCreativeCVStyles> }) {
  const { personalData, skills, languages } = state;
  const fs = layout.fontSize;
  const showPhoto = layout.showPhoto && personalData.photo;
  const isMinimal = layout.headerStyle === "minimal";
  return (
    <View style={isMinimal ? { ...s.sidebar, padding: "20 12 20 12" } : s.sidebar} fixed>
      {showPhoto && (
        <Image
          src={showPhoto}
          style={isMinimal ? { ...s.sidebarPhoto, width: 60, height: 60, borderRadius: 30, marginBottom: 10 } : s.sidebarPhoto}
        />
      )}
      <Text style={isMinimal ? { ...s.sidebarName, fontSize: fs + 1 } : s.sidebarName}>
        {personalData.firstName} {personalData.lastName}
      </Text>
      {!isMinimal && state.jobPosting?.jobTitle && (
        <Text style={s.sidebarTitle}>
          {state.jobPosting.jobTitle}
        </Text>
      )}

      {/* Contact */}
      <CreativeContact personalData={personalData} s={s} isMinimal={isMinimal} />

      {/* Skills in sidebar */}
      <CreativeSkills skills={skills} s={s} isMinimal={isMinimal} />

      {/* Languages in sidebar */}
      <CreativeLanguages languages={languages} s={s} isMinimal={isMinimal} />
    </View>
  );
}

function CreativeContact({ personalData, s, isMinimal }: { personalData: CVProps["state"]["personalData"]; s: ReturnType<typeof createCreativeCVStyles>; isMinimal: boolean }) {
  return (
    <>
      {!isMinimal && <Text style={s.sidebarSectionTitle}>Kontakt</Text>}
      {personalData.email && (
        <Text style={s.sidebarText}>{personalData.email}</Text>
      )}
      {personalData.phone && (
        <Text style={s.sidebarText}>{personalData.phone}</Text>
      )}
      {personalData.address.city && (
        <Text style={s.sidebarText}>
          {personalData.address.zip} {personalData.address.city}
        </Text>
      )}
      {personalData.linkedInUrl && (
        <Text style={s.sidebarText}>
          {personalData.linkedInUrl}
        </Text>
      )}
    </>
  );
}
