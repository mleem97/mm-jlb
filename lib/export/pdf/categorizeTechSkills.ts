import type { ApplicationState } from "@/types/application";

export function categorizeTechSkills(skills: ApplicationState["skills"]) {
    const categories = {
      languages: [] as string[],
      frontend: [] as string[],
      backend: [] as string[],
      devops: [] as string[],
      other: [] as string[],
    };

    const languageKeywords = ["javascript", "typescript", "python", "java", "c++", "c#", "go", "rust", "php", "ruby", "swift", "kotlin", "scala", "r"];
    const frontendKeywords = ["react", "vue", "angular", "next", "svelte", "tailwind", "css", "html", "sass", "redux", "webpack", "vite"];
    const backendKeywords = ["node", "express", "fastapi", "django", "flask", "spring", "nestjs", "graphql", "rest", "api", "sql", "postgres", "mysql", "mongodb", "redis"];
    const devopsKeywords = ["docker", "kubernetes", "k8s", "aws", "azure", "gcp", "ci/cd", "jenkins", "github actions", "terraform", "ansible", "linux", "nginx"];

    skills.forEach((skill) => {
      const name = skill.name.toLowerCase();
      if (languageKeywords.some((kw) => name.includes(kw))) {
        categories.languages.push(skill.name);
      } else if (frontendKeywords.some((kw) => name.includes(kw))) {
        categories.frontend.push(skill.name);
      } else if (backendKeywords.some((kw) => name.includes(kw))) {
        categories.backend.push(skill.name);
      } else if (devopsKeywords.some((kw) => name.includes(kw))) {
        categories.devops.push(skill.name);
      } else {
        categories.other.push(skill.name);
      }
    });

    return categories;
  }
