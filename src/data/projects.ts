import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "vaiaksh-cp-runner",
    name: "Vaiaksh CP Runner",
    shortName: "CP Runner",
    category: "Developer Tools",
    type: "Visual Studio Code Extension",
    version: "0.0.3",
    status: "Published",
    featured: true,
    repository: "https://github.com/aks1727/VaiaksCPRunnerExtension_for_vscode",
    publisher: "aks1727",
    description:
      "A lightweight, low-latency competitive programming runner for Visual Studio Code, engineered for C++, Java, and Python.",
    extendedDescription:
      "Vaiaksh CP Runner provides an integrated execution environment for competitive programming. It pairs a dedicated side panel with persistent custom input, live output rendering, execution metrics, and automated Time Limit Exceeded safeguards.",
    technologies: ["Visual Studio Code", "Node.js", "TypeScript", "JavaScript"],
    languages: ["C++", "Java", "Python"],
    requirements: ["GCC / g++", "JDK 8 or newer", "Python 3"],
    features: [
      {
        marker: "01",
        title: "Three-language execution",
        detail: "Compile and run C++ with g++, Java with javac and java, and Python with python3 from one focused environment.",
      },
      {
        marker: "02",
        title: "A dedicated working surface",
        detail: "Keep custom input buffered, inspect live output, and run code from an integrated side panel.",
      },
      {
        marker: "03",
        title: "Guardrails for the difficult cases",
        detail: "Configurable timeouts terminate processes with SIGKILL so infinite loops do not hold the editor hostage.",
      },
      {
        marker: "04",
        title: "Useful execution signals",
        detail: "Read runtime in milliseconds, peak resident memory, and process exit codes without breaking flow.",
      },
      {
        marker: "05",
        title: "Output with a ceiling",
        detail: "Output truncates after 50,000 characters to protect the editor from excessive rendering work.",
      },
    ],
    configuration: [
      { key: "vaiaksh-cp-runner.autoOpenUI", value: "false", detail: "Boolean" },
      { key: "vaiaksh-cp-runner.panelWidth", value: "30", detail: "Number · 10—90" },
      { key: "vaiaksh-cp-runner.timeout", value: "5000", detail: "Milliseconds" },
    ],
    keybindings: [
      { action: "Run", windows: "Ctrl + Enter", mac: "Cmd + Enter" },
      { action: "Toggle panel", windows: "Ctrl + Shift + C", mac: "Cmd + Shift + C" },
    ],
    releases: [
      { version: "0.0.3", changes: ["Current published release."] },
      { version: "0.0.2", changes: ["Added automatic UI opening configuration.", "Improved ESLint dependency alignment."] },
      { version: "0.0.1", changes: ["Initial release.", "C++, Java, and Python execution.", "Split-panel interface and output length protection."] },
    ],
  },
];

export const allTechnologies = [...new Set(projects.flatMap((project) => [...project.languages, ...project.technologies]))];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
