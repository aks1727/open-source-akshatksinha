export type ProjectStatus = "Published" | "In progress" | "Archived";

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  type: string;
  version: string;
  status: ProjectStatus;
  featured: boolean;
  repository: string;
  publisher: string;
  description: string;
  extendedDescription: string;
  technologies: string[];
  languages: string[];
  requirements: string[];
  features: { title: string; detail: string; marker: string }[];
  configuration: { key: string; value: string; detail: string }[];
  keybindings: { action: string; windows: string; mac: string }[];
  releases: { version: string; changes: string[] }[];
};
