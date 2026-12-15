import type { PdfStyles } from "../types";
import ReactPDF from "@react-pdf/renderer";
import type { ApplicationState } from "@/types/application";
const { View, Text, Link } = ReactPDF;

export function AcademicEducation({ education, s }: { education: ApplicationState["education"]; s: PdfStyles }) {
  return <>{education.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Bildung</Text>
          {education.map((edu) => (
            <View key={edu.id} style={s.entryBlock} wrap={false}>
              <Text style={s.entryTitle}>
                {edu.degree || edu.type} — {edu.institution}
              </Text>
              <Text style={s.entryDate}>
                {edu.startDate} – {edu.endDate || "heute"}
              </Text>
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

export function AcademicProjects({ projects, s }: { projects: ApplicationState["projects"]; s: PdfStyles }) {
  return <>{projects.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Publikationen & Projekte</Text>
          {projects.map((proj) => (
            <View key={proj.id} style={s.pubEntry} wrap={false}>
              <Text style={s.pubTitle}>{proj.name}</Text>
              {proj.description && <Text style={s.pubDesc}>{proj.description}</Text>}
              {proj.technologies.length > 0 && (
                <Text style={s.pubMeta}>
                  Technologien: {proj.technologies.join(", ")}
                </Text>
              )}
              {proj.url && (
                <Link src={proj.url} style={s.link}>
                  {proj.url}
                </Link>
              )}
            </View>
          ))}
        </View>
      )}</>;
}

export function AcademicExperience({ workExperience, s }: { workExperience: ApplicationState["workExperience"]; s: PdfStyles }) {
  return <>{workExperience.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Akademische Laufbahn</Text>
          {workExperience.map((exp) => (
            <View key={exp.id} style={s.entryBlock} wrap={false}>
              <Text style={s.entryTitle}>
                {exp.jobTitle} — {exp.company}
              </Text>
              <Text style={s.entryDate}>
                {exp.startDate} – {exp.isCurrentJob ? "heute" : exp.endDate || "k.A."}
              </Text>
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

export function AcademicCertificates({ certificates, s }: { certificates: ApplicationState["certificates"]; s: PdfStyles }) {
  return <>{certificates.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Auszeichnungen & Zertifikate</Text>
          {certificates.map((cert) => (
            <View key={cert.id} style={s.entryBlock} wrap={false}>
              <Text style={s.entryTitle}>{cert.name}</Text>
              <Text style={s.entryDate}>
                {[cert.issuingOrganization, cert.issueDate].filter(Boolean).join(", ")}
              </Text>
            </View>
          ))}
        </View>
      )}</>;
}

export function AcademicSkills({ skills, s }: { skills: ApplicationState["skills"]; s: PdfStyles }) {
  return <>{skills.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Kenntnisse</Text>
          <View style={s.skillRow}>
            {skills.map((skill) => (
              <Text key={skill.id} style={s.skillBadge}>
                {skill.name}
              </Text>
            ))}
          </View>
        </View>
      )}</>;
}

export function AcademicLanguages({ languages, s }: { languages: ApplicationState["languages"]; s: PdfStyles }) {
  return <>{languages.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Sprachen</Text>
          <Text style={s.inlineText}>
            {languages.map((lang) => `${lang.name} (${lang.level})`).join("  ·  ")}
          </Text>
        </View>
      )}</>;
}
