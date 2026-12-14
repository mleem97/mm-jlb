import type { PdfStyles } from "../types";
import ReactPDF from "@react-pdf/renderer";
import type { ApplicationState } from "@/types/application";
const { View, Text, Link } = ReactPDF;

export function ExecutiveExperience({ workExperience, s }: { workExperience: ApplicationState["workExperience"]; s: PdfStyles }) {
  return <>{workExperience.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Berufserfahrung</Text>
          <View style={s.sectionUnderline} />
          {workExperience.map((exp) => (
            <View key={exp.id} wrap={false}>
              <View style={s.entryRow}>
                <Text style={s.entryTitle}>
                  {exp.jobTitle} — {exp.company}
                </Text>
                <Text style={s.entryDate}>
                  {exp.startDate} – {exp.isCurrentJob ? "heute" : exp.endDate || "k.A."}
                </Text>
              </View>
              {exp.location && <Text style={s.entrySub}>{exp.location}</Text>}
              {exp.tasks.map((task, i) => (
                <Text key={`t-${exp.id}-${i}`} style={s.bullet}>
                  • {task}
                </Text>
              ))}
            </View>
          ))}
        </View>
      )}</>;
}

export function ExecutiveEducation({ education, s }: { education: ApplicationState["education"]; s: PdfStyles }) {
  return <>{education.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Bildung</Text>
          <View style={s.sectionUnderline} />
          {education.map((edu) => (
            <View key={edu.id} wrap={false}>
              <View style={s.entryRow}>
                <Text style={s.entryTitle}>
                  {edu.degree || edu.type} — {edu.institution}
                </Text>
                <Text style={s.entryDate}>
                  {edu.startDate} – {edu.endDate || "heute"}
                </Text>
              </View>
              {(edu.fieldOfStudy || edu.grade) && (
                <Text style={s.entrySub}>
                  {[edu.fieldOfStudy, edu.grade ? `Note: ${edu.grade}` : ""].filter(Boolean).join(" · ")}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}</>;
}

export function ExecutiveProjects({ projects, s, pc }: { projects: ApplicationState["projects"]; s: PdfStyles; pc: string }) {
  return <>{projects.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Projekte</Text>
          <View style={s.sectionUnderline} />
          {projects.map((proj) => (
            <View key={proj.id} wrap={false}>
              <Text style={s.entryTitle}>{proj.name}</Text>
              {proj.description && <Text style={s.text}>{proj.description}</Text>}
              {proj.url && (
                <Link src={proj.url} style={{ ...s.text, color: pc }}>
                  {proj.url}
                </Link>
              )}
            </View>
          ))}
        </View>
      )}</>;
}

export function ExecutiveSkills({ skills, s }: { skills: ApplicationState["skills"]; s: PdfStyles }) {
  return <>{skills.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Kenntnisse</Text>
          <View style={s.sectionUnderline} />
          <Text style={s.inlineText}>
            {skills.map((skill) => skill.name).join(", ")}
          </Text>
        </View>
      )}</>;
}

export function ExecutiveLanguages({ languages, s }: { languages: ApplicationState["languages"]; s: PdfStyles }) {
  return <>{languages.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Sprachen</Text>
          <View style={s.sectionUnderline} />
          <Text style={s.inlineText}>
            {languages.map((lang) => `${lang.name} (${lang.level})`).join("  ·  ")}
          </Text>
        </View>
      )}</>;
}

export function ExecutiveCertificates({ certificates, s }: { certificates: ApplicationState["certificates"]; s: PdfStyles }) {
  return <>{certificates.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Zertifikate</Text>
          <View style={s.sectionUnderline} />
          {certificates.map((cert) => (
            <View key={cert.id} wrap={false}>
              <View style={s.entryRow}>
                <Text style={s.entryTitle}>{cert.name}</Text>
                {cert.issueDate && <Text style={s.entryDate}>{cert.issueDate}</Text>}
              </View>
              {cert.issuingOrganization && (
                <Text style={s.entrySub}>{cert.issuingOrganization}</Text>
              )}
            </View>
          ))}
        </View>
      )}</>;
}
