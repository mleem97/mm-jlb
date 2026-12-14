import type { PdfStyles } from "../types";
import ReactPDF from "@react-pdf/renderer";
import type { ApplicationState } from "@/types/application";
import type { categorizeTechSkills } from "../categorizeTechSkills";
const { View, Text, Link } = ReactPDF;

export function TechSkills({ skills, s, techStack }: { skills: ApplicationState["skills"]; s: PdfStyles; techStack: ReturnType<typeof categorizeTechSkills> }) {
  return <>{skills.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Tech Stack</Text>
          {techStack.languages.length > 0 && (
            <View style={s.techCategory}>
              <Text style={s.techLabel}>Languages:</Text>
              <Text style={s.techList}>{techStack.languages.join(", ")}</Text>
            </View>
          )}
          {techStack.frontend.length > 0 && (
            <View style={s.techCategory}>
              <Text style={s.techLabel}>Frontend:</Text>
              <Text style={s.techList}>{techStack.frontend.join(", ")}</Text>
            </View>
          )}
          {techStack.backend.length > 0 && (
            <View style={s.techCategory}>
              <Text style={s.techLabel}>Backend:</Text>
              <Text style={s.techList}>{techStack.backend.join(", ")}</Text>
            </View>
          )}
          {techStack.devops.length > 0 && (
            <View style={s.techCategory}>
              <Text style={s.techLabel}>DevOps:</Text>
              <Text style={s.techList}>{techStack.devops.join(", ")}</Text>
            </View>
          )}
          {techStack.other.length > 0 && (
            <View style={s.techCategory}>
              <Text style={s.techLabel}>Other:</Text>
              <Text style={s.techList}>{techStack.other.join(", ")}</Text>
            </View>
          )}
        </View>
      )}</>;
}

export function TechProjects({ projects, s }: { projects: ApplicationState["projects"]; s: PdfStyles }) {
  return <>{projects.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Key Projects</Text>
          {projects.map((proj) => (
            <View key={proj.id} wrap={false}>
              <View style={s.projectHeader}>
                <Text style={s.projectTitle}>{proj.name}</Text>
                <Text style={s.projectDate}>
                  {proj.startDate}
                  {proj.endDate ? ` – ${proj.endDate}` : " – present"}
                </Text>
              </View>
              {proj.role && (
                <Text style={s.entrySub}>{proj.role}</Text>
              )}
              {proj.description && (
                <Text style={s.projectDesc}>→ {proj.description}</Text>
              )}
              {proj.technologies.length > 0 && (
                <Text style={s.projectTech}>
                  → {proj.technologies.join(", ")}
                </Text>
              )}
              {proj.url && (
                <Link src={proj.url} style={s.projectUrl}>
                  → {proj.url}
                </Link>
              )}
            </View>
          ))}
        </View>
      )}</>;
}

export function TechExperience({ workExperience, s }: { workExperience: ApplicationState["workExperience"]; s: PdfStyles }) {
  return <>{workExperience.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Professional Experience</Text>
          {workExperience.map((exp) => (
            <View key={exp.id} wrap={false}>
              <View style={s.entryRow}>
                <Text style={s.entryTitle}>
                  {exp.jobTitle} @ {exp.company}
                </Text>
                <Text style={s.entryDate}>
                  {exp.startDate} –{" "}
                  {exp.isCurrentJob ? "present" : exp.endDate || "N/A"}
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

export function TechEducation({ education, s }: { education: ApplicationState["education"]; s: PdfStyles }) {
  return <>{education.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Education</Text>
          {education.map((edu) => (
            <View key={edu.id} wrap={false}>
              <View style={s.entryRow}>
                <Text style={s.entryTitle}>
                  {edu.degree || edu.type} — {edu.institution}
                </Text>
                <Text style={s.entryDate}>
                  {edu.startDate} – {edu.endDate || "present"}
                </Text>
              </View>
              {(edu.fieldOfStudy || edu.grade) && (
                <Text style={s.entrySub}>
                  {[
                    edu.fieldOfStudy,
                    edu.grade ? `Grade: ${edu.grade}` : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}</>;
}

export function TechCertificates({ certificates, s }: { certificates: ApplicationState["certificates"]; s: PdfStyles }) {
  return <>{certificates.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Certifications</Text>
          {certificates.map((cert) => (
            <View key={cert.id} wrap={false}>
              <View style={s.certRow}>
                <Text style={s.certName}>{cert.name}</Text>
                {cert.issueDate && (
                  <Text style={s.certDate}>{cert.issueDate}</Text>
                )}
              </View>
              {cert.issuingOrganization && (
                <Text style={s.certOrg}>{cert.issuingOrganization}</Text>
              )}
            </View>
          ))}
        </View>
      )}</>;
}

export function TechLanguages({ languages, s }: { languages: ApplicationState["languages"]; s: PdfStyles }) {
  return <>{languages.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Languages</Text>
          <View style={s.techCategory}>
            <Text style={s.techList}>
              {languages.map((lang) => `${lang.name} (${lang.level})`).join(", ")}
            </Text>
          </View>
        </View>
      )}</>;
}
