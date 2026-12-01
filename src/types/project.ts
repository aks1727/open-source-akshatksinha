export type ProjectStatus = "Published" | "Released" | "In progress" | "Archived";

export type ProjectIconType = "runner" | "akmoji";

export type ProjectHeroVisual = "runner-terminal" | "akmoji-picker";

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  packageName?: string;
  category: string;
  type: string;
  platform?: string;
  version: string;
  status: ProjectStatus;
  featured: boolean;
  icon: ProjectIconType;
  heroVisual: ProjectHeroVisual;
  /** Verified repository URL when publicly hosted; leave undefined until published. */
  repository?: string;
  /** Verified release or package download URL; leave undefined until published. */
  releaseUrl?: string;
  publisher: string;
  publisherUrl: string;
  description: string;
  extendedDescription: string;
  technologies: string[];
  languages: string[];
  requirements: string[];
  specs: { label: string; value: string; live?: boolean }[];
  overviewHeading: { line1: string; line2: string };
  features: { title: string; detail: string; marker: string }[];
  technologyDetails?: { name: string; role: string; layer: string }[];
  configuration?: { key: string; value: string; detail: string }[];
  keybindings?: { action: string; windows: string; mac: string }[];
  desktopIntegration?: { label: string; value: string; detail: string }[];
  storage?: {
    databasePath: string;
    engine: string;
    records: string[];
    summary: string;
  };
  packaging?: {
    format: string;
    artifact: string;
    targetPlatform: string;
    statusNote: string;
    repositoryNote: string;
    installationNotes: { step: string; title: string; detail: string }[];
  };
  requirementsHeading?: { line1: string; line2: string };
  releases: { version: string; changes: string[] }[];
};
