import Link from "next/link";
import HomeSpotlight from "@/components/home-spotlight";
import { ArrowUpRight, GithubIcon, ProjectIcon } from "@/components/icons";
import ProjectDirectory from "@/components/project-directory";
import { Reveal } from "@/components/reveal";
import { allTechnologies, projects } from "@/data/projects";

const featured = projects.find((project) => project.featured)!;

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <i />
      {children}
    </div>
  );
}

function LabPreview() {
  return (
    <div className="lab-preview" aria-label="Overview of published open-source projects">
      <div className="runner-glow" />
      <div className="runner-grid" />
      <div className="runner-chrome">
        <span><i /><i /><i /></span>
        <b>aks / lab</b>
        <em>{projects.length} active releases</em>
      </div>

      <div className="lab-list">
        {projects.map((project, index) => {
          const highlights = [...new Set([...project.languages, ...project.technologies])].slice(0, 3);
          return (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="lab-row">
              <div className="lab-row-head">
                <span className="lab-row-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="lab-row-icon">
                  <ProjectIcon icon={project.icon} />
                </span>
                <div className="lab-row-title">
                  <strong>{project.name}</strong>
                  <span>{project.type}</span>
                </div>
                <em className="lab-row-version">v{project.version}</em>
              </div>
              <div className="lab-row-foot">
                <div className="lab-row-tags">
                  {highlights.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="lab-row-link">
                  {project.status} <ArrowUpRight />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="runner-command">
        <span>$</span> aks-lab --index <b>● {projects.length} projects online</b>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero shell">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="pulse" />
            Independent open-source laboratory <span className="kicker-line" /> EST. 2026
          </div>
          <h1>
            Building tools.
            <br />
            <em>Sharing knowledge.</em>
            <br />
            Open by design.
          </h1>
          <p>
            Independent software projects spanning developer tools and Linux desktop utilities — built to solve real
            problems and improve everyday workflows.
          </p>
          <div className="hero-actions">
            <a className="button button-solid" href="#projects">
              Explore projects <ArrowUpRight />
            </a>
            <a className="button button-ghost" href="https://github.com/aks1727" target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <LabPreview />
          <div className="hero-index">
            {String(projects.length).padStart(2, "0")} <span>/</span> RELEASES
          </div>
          <div className="axis axis-x" />
          <div className="axis axis-y" />
        </div>
        <div className="hero-foot">
          <span>SCROLL TO EXPLORE</span>
          <i />
          <span>AKS / OPEN SYSTEMS</span>
        </div>
      </section>

      <section className="featured-section" id="featured">
        <div className="shell">
          <Reveal>
            <HomeSpotlight projects={projects} />
          </Reveal>
        </div>
      </section>

      <section className="projects-section shell" id="projects">
        <SectionLabel index="02">Project registry</SectionLabel>
        <Reveal className="section-heading">
          <div>
            <h2>
              A small, deliberate
              <br />
              <em>collection in motion.</em>
            </h2>
          </div>
          <p>
            Each project begins with a useful constraint, then stays open to the people who rely on it. The registry is
            built to grow across editors, CLI utilities, and native Linux desktop tools.
          </p>
        </Reveal>
        <ProjectDirectory projects={projects} />
      </section>

      <section className="technologies-section" id="technologies">
        <div className="shell">
          <SectionLabel index="03">Technology field</SectionLabel>
          <Reveal className="technology-header">
            <h2>
              Built in the
              <br />
              <em>languages of work.</em>
            </h2>
            <p>A living cross-section of the tools behind every published project.</p>
          </Reveal>
          <div className="technology-matrix">
            {allTechnologies.map((technology, index) => (
              <Reveal key={technology} delay={index * 0.035} className="technology-cell">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{technology}</strong>
                <i>↗</i>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contribute-section shell" id="contribute">
        <Reveal className="contribute-frame">
          <div className="contribute-serial">
            OPEN / SOURCE
            <br />
            PROTOCOL
          </div>
          <div>
            <p className="eyebrow">04 / Contribute</p>
            <h2>
              Useful software
              <br />
              is a <em>shared practice.</em>
            </h2>
          </div>
          <div className="contribute-right">
            <p>
              Every repository is an invitation to make something clearer, more resilient, or more useful for the next
              developer.
            </p>
            <a className="button button-solid" href="https://github.com/aks1727" target="_blank" rel="noreferrer">
              Explore repositories <ArrowUpRight />
            </a>
          </div>
          <div className="contribution-paths">
            <a href={`${featured.repository}/issues`} target="_blank" rel="noreferrer">
              <span>01</span> Report a bug <ArrowUpRight />
            </a>
            <a href={`${featured.repository}/issues`} target="_blank" rel="noreferrer">
              <span>02</span> Suggest improvements <ArrowUpRight />
            </a>
            <a href={`${featured.repository}/pulls`} target="_blank" rel="noreferrer">
              <span>03</span> Submit a pull request <ArrowUpRight />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
