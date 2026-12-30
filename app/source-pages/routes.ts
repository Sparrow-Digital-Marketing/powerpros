import { projectSections, projects, projectTerms } from "./project-data";
import { residentialPages } from "./residential-data";

const residentialRoutes = residentialPages.map((page) => {
  const defaultDescription = page.path === "/residential-services"
    ? "Explore residential electrical services from Power Pros in Connecticut."
    : `${page.title} electrical services from Power Pros in Connecticut.`;

  return {
    ...page,
    kind: "residential" as const,
    description: "description" in page ? page.description : defaultDescription,
  };
});

const projectOverview = {
  title: "Projects",
  path: "/projects",
  description: "Browse electrical project galleries from Power Pros.",
  kind: "projects" as const,
};

const projectGroups = projectSections.map((section) => ({
  ...section,
  path: `/projects/${section.slug}`,
  kind: "project-group" as const,
  description: `${section.title} electrical projects from Power Pros.`,
}));

const projectDetails = projects.map((project) => ({
  ...project,
  path: `/project/${project.slug}`,
  kind: "project" as const,
  description: `${project.title} project by Power Pros Electrical Services.`,
}));

const projectArchives = projectTerms.map((term) => ({
  ...term,
  path: `/project_category/${term.slug}`,
  kind: "project-archive" as const,
  description: `Browse Power Pros projects in ${term.title}.`,
}));

export const samplePost = {
  title: "Hello world!",
  path: "/hello-world",
  description: "Welcome to WordPress. This is your first post. Edit or delete it, then start writing!",
  kind: "sample" as const,
};

const sampleArchives = [
  { title: "powerproselstg", path: "/author/powerproselstg" },
  { title: "Uncategorized", path: "/category/uncategorized" },
].map((page) => ({ ...page, description: samplePost.description, kind: "sample-archive" as const }));

export const publishedPages = [
  ...residentialRoutes,
  projectOverview,
  ...projectGroups,
  ...projectDetails,
  ...projectArchives,
];

export const sourcePages = [...publishedPages, samplePost, ...sampleArchives];

export type SourcePage = (typeof sourcePages)[number];

export function linkedPages(page: SourcePage) {
  switch (page.kind) {
    case "projects":
      return projectGroups;
    case "project-archive":
      return projectDetails.filter((project) => project.terms.includes(page.id)).reverse();
    case "sample-archive":
      return [samplePost];
    default:
      return [];
  }
}
