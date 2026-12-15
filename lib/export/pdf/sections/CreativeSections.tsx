import type { PdfStyles } from "../types";
import ReactPDF from "@react-pdf/renderer";
import type { ApplicationState } from "@/types/application";
const { View, Text, Link } = ReactPDF;

export function CreativeSkills({ skills, s, isMinimal }: { skills: ApplicationState["skills"]; s: PdfStyles; isMinimal: boolean }) {
  return <>{skills.length > 0 && (
            <>
              {!isMinimal && <Text style={s.sidebarSectionTitle}>Kenntnisse</Text>}
              {isMinimal && <View style={{ marginTop: 8 }} />}
              {skills.map((skill) => (
                <View key={skill.id} style={s.sidebarSkillRow}>
                  <Text style={s.sidebarSkillName}>
                    {skill.name}
                  </Text>
                  <View style={s.sidebarSkillBar}>
                    <View
                      style={{
                        ...s.sidebarSkillFill,
                        width: `${(skill.level / 5) * 100}%`,
                      }}
                    />
                  </View>
                </View>
              ))}
            </>
          )}</>;
}

export function CreativeLanguages({ languages, s, isMinimal }: { languages: ApplicationState["languages"]; s: PdfStyles; isMinimal: boolean }) {
  return <>{languages.length > 0 && (
            <>
              {!isMinimal && <Text style={s.sidebarSectionTitle}>Sprachen</Text>}
              {isMinimal && <View style={{ marginTop: 6 }} />}
              {languages.map((lang) => (
                <Text key={lang.id} style={s.sidebarText}>
                  {lang.name} — {lang.level}
                </Text>
              ))}
            </>
          )}</>;
}

export function CreativeProjects({ projects, s, pc }: { projects: ApplicationState["projects"]; s: PdfStyles; pc: string }) {
  return <>{projects.length > 0 && (
            <View style={s.section}>
              <Text style={s.sectionTitle}>Projekte</Text>
              {projects.map((proj) => (
                <View key={proj.id} wrap={false}>
                  <Text style={s.entryTitle}>{proj.name}</Text>
                  {proj.description && (
                    <Text style={s.text}>{proj.description}</Text>
                  )}
                  {proj.technologies.length > 0 && (
                    <View style={s.techRow}>
                      {proj.technologies.map((tech, i) => (
                        <Text
                          key={`tech-${proj.id}-${i}`}
                          style={s.techBadge}
                        >
                          {tech}
                        </Text>
                      ))}
                    </View>
                  )}
                  {proj.url && (
                    <Link
                      src={proj.url}
                      style={{ ...s.text, color: pc }}
                    >
                      {proj.url}
                    </Link>
                  )}
                </View>
              ))}
            </View>
          )}</>;
}
