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
    icon: "runner",
    heroVisual: "runner-terminal",
    repository: "https://github.com/aks1727/VaiaksCPRunnerExtension_for_vscode",
    publisher: "aks1727",
    publisherUrl: "https://github.com/aks1727",
    description:
      "A lightweight, low-latency competitive programming runner for Visual Studio Code, engineered for C++, Java, and Python.",
    extendedDescription:
      "Vaiaksh CP Runner provides an integrated execution environment for competitive programming. It pairs a dedicated side panel with persistent custom input, live output rendering, execution metrics, and automated Time Limit Exceeded safeguards.",
    technologies: ["Visual Studio Code", "Node.js", "TypeScript", "JavaScript"],
    languages: ["C++", "Java", "Python"],
    requirements: ["GCC / g++", "JDK 8 or newer", "Python 3"],
    specs: [
      { label: "Release", value: "v0.0.3" },
      { label: "Publisher", value: "aks1727" },
      { label: "State", value: "Published", live: true },
      { label: "Environment", value: "VS Code" },
    ],
    overviewHeading: {
      line1: "Designed for the",
      line2: "moment after compile.",
    },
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
    requirementsHeading: {
      line1: "Bring your",
      line2: "own toolchain.",
    },
    releases: [
      { version: "0.0.3", changes: ["Current published release."] },
      { version: "0.0.2", changes: ["Added automatic UI opening configuration.", "Improved ESLint dependency alignment."] },
      { version: "0.0.1", changes: ["Initial release.", "C++, Java, and Python execution.", "Split-panel interface and output length protection."] },
    ],
  },
  {
    slug: "akmoji",
    name: "Akmoji",
    shortName: "Akmoji",
    packageName: "akmoji",
    category: "Linux Desktop Utility / Productivity Tool",
    type: "Linux Desktop Utility",
    platform: "Linux (Fedora RPM packaging)",
    version: "0.0.1",
    status: "Released",
    featured: false,
    icon: "akmoji",
    heroVisual: "akmoji-picker",
    // Configurable: add verified repository and release URLs here once published.
    repository: "https://github.com/aks1727/akmoji",
    releaseUrl: "https://github.com/aks1727/akmoji/releases/tag/v0.0.1",
    publisher: "aks1727",
    publisherUrl: "https://github.com/aks1727",
    description:
      "A lightweight, floating emoji picker for Linux desktops, designed to make searching, selecting and inserting emojis faster and more convenient.",
    extendedDescription:
      "It provides a compact GTK4 and Libadwaita interface with intelligent emoji categorization, real-time search, persistent history and favorites. The application integrates with the Linux desktop environment and supports emoji insertion through X11 and Wayland, with clipboard fallback.",
    technologies: ["GTK4", "Libadwaita", "IBus emoji dictionary", "SQLite"],
    languages: ["Python"],
    requirements: [
      "Linux desktop session (Fedora)",
      "Python 3 runtime",
      "GTK4 & Libadwaita libraries",
      "IBus emoji dictionary",
      "SQLite",
    ],
    specs: [
      { label: "Release", value: "v0.0.1" },
      { label: "Package", value: "akmoji" },
      { label: "Platform", value: "Linux · Fedora RPM" },
      { label: "State", value: "Released", live: true },
    ],
    overviewHeading: {
      line1: "Fast emoji discovery,",
      line2: "built for Linux desktops.",
    },
    features: [
      {
        marker: "01",
        title: "Floating Emoji Picker",
        detail:
          "Compact GTK4 and Libadwaita desktop interface designed for quick access without interrupting workflow.",
      },
      {
        marker: "02",
        title: "Intelligent Emoji Search",
        detail:
          "Uses the IBus emoji dictionary with structured emoji categorization and real-time name and keyword search.",
      },
      {
        marker: "03",
        title: "History and Favorites",
        detail:
          "SQLite-backed persistence for recently used and favorite emojis stored locally at ~/.local/share/akmoji/akmoji.db.",
      },
      {
        marker: "04",
        title: "Desktop Integration",
        detail:
          "Supports emoji insertion across X11 and Wayland with clipboard fallback, and launches via a configured GNOME global keyboard shortcut.",
      },
      {
        marker: "05",
        title: "Fedora Packaging",
        detail:
          "Packaged as an RPM (akmoji-0.0.1-1.fc45.noarch.rpm) and successfully built and installed on Fedora.",
      },
    ],
    technologyDetails: [
      { name: "Python", role: "Application runtime and desktop integration logic", layer: "Language" },
      { name: "GTK4", role: "Native floating picker window and input handling", layer: "UI Toolkit" },
      { name: "Libadwaita", role: "Adaptive GNOME visual style and interface patterns", layer: "Desktop UI" },
      { name: "IBus emoji dictionary", role: "Emoji categories, names, and keyword search index", layer: "Search Source" },
      { name: "SQLite", role: "Local persistence for recent history and favorites", layer: "Database" },
    ],
    desktopIntegration: [
      { label: "X11 Support", value: "Direct insertion", detail: "Injects selected emojis into active X11 applications" },
      { label: "Wayland Support", value: "Session native", detail: "Integrates with Wayland desktop sessions" },
      { label: "Clipboard Fallback", value: "Automatic copy", detail: "Copies the selected emoji when direct insertion is unavailable" },
      { label: "GNOME Shortcut", value: "Global hotkey", detail: "Can be launched immediately via a configured GNOME global keyboard shortcut" },
    ],
    storage: {
      databasePath: "~/.local/share/akmoji/akmoji.db",
      engine: "SQLite",
      records: ["Recently used emojis", "Favorite emojis"],
      summary:
        "All usage history and pinned favorites stay local to the user session inside a single SQLite database following XDG data directory conventions.",
    },
    packaging: {
      format: "RPM (.noarch.rpm)",
      artifact: "akmoji-0.0.1-1.fc45.noarch.rpm",
      targetPlatform: "Linux (Fedora)",
      statusNote:
        "Built and installed locally on Fedora. Akmoji is not distributed through Fedora's official repositories.",
      repositoryNote:
        "Repository and release download URLs are configurable in project metadata and will be linked once publicly hosted.",
      installationNotes: [
        {
          step: "01",
          title: "Obtain the local RPM package",
          detail:
            "Use the built package artifact akmoji-0.0.1-1.fc45.noarch.rpm (or download it once a public release URL is configured).",
        },
        {
          step: "02",
          title: "Install on Fedora",
          detail:
            "Install the local RPM package on Fedora with its Python, GTK4, Libadwaita, IBus emoji dictionary, and SQLite dependencies.",
        },
        {
          step: "03",
          title: "Bind a GNOME global shortcut",
          detail:
            "Configure a GNOME global keyboard shortcut to summon the floating picker over X11 or Wayland whenever needed.",
        },
      ],
    },
    requirementsHeading: {
      line1: "Built for a native",
      line2: "Fedora desktop.",
    },
    releases: [
      {
        version: "0.0.1",
        changes: [
          "Initial release of Akmoji.",
          "Compact GTK4 and Libadwaita floating emoji picker.",
          "Real-time name and keyword search powered by the IBus emoji dictionary.",
          "SQLite persistence for history and favorites at ~/.local/share/akmoji/akmoji.db.",
          "X11 and Wayland emoji insertion with clipboard fallback and GNOME shortcut launch.",
          "Successfully packaged and installed on Fedora as akmoji-0.0.1-1.fc45.noarch.rpm.",
        ],
      },
    ],
  },
];

export const allTechnologies = [...new Set(projects.flatMap((project) => [...project.languages, ...project.technologies]))];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
