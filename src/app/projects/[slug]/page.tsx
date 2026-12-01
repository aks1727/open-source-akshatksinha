import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AkmojiVisual from "@/components/akmoji-visual";
import { ArrowUpRight, GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.name} — AKS/LAB` : "Project — AKS/LAB",
    description: project?.description,
  };
}

function RunnerTerminal() {
  return (
    <div className="project-terminal">
      <div className="terminal-bar">
        <span><i /><i /><i /></span>
        <b>execution.session</b>
        <em>live</em>
      </div>
      <div className="terminal-body">
        <p><span>$</span> language.detect()</p>
        <p className="muted">C++ · Java · Python</p>
        <p><span>$</span> runner.health()</p>
        <p className="success">✓ online <i /> ready for input</p>
        <div className="terminal-line"><span>$</span><b /></div>
      </div>
      <div className="terminal-footer">
        <span>SIGKILL SAFE</span>
        <span>OUTPUT LIMIT 50K</span>
      </div>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasConfigAndKeys = Boolean(project.configuration?.length && project.keybindings?.length);
  const hasTechAndDesktop = Boolean(project.technologyDetails?.length && project.desktopIntegration?.length);
  const releaseSectionIndex = project.storage && project.packaging ? "07" : project.storage || project.packaging ? "06" : "05";

  return (
    <main className="project-page">
      <section className="project-hero shell">
        <Link href="/#projects" className="back-link">← Back to registry</Link>
        <div className="project-hero-grid">
          <Reveal>
            <p className="eyebrow">{project.category} <span /> {project.type}</p>
            <h1>{project.name}<em> / {project.version}</em></h1>
            <p className="project-intro">{project.description}</p>
            <div className="project-hero-actions">
              {project.repository ? (
                <>
                  <a className="button button-solid" href={project.repository} target="_blank" rel="noreferrer">
                    <GithubIcon /> View repository
                  </a>
                  <a className="button button-ghost" href={`${project.repository}/issues`} target="_blank" rel="noreferrer">
                    Report an issue <ArrowUpRight />
                  </a>
                </>
              ) : (
                <>
                  <a className="button button-solid" href={project.publisherUrl} target="_blank" rel="noreferrer">
                    <GithubIcon /> GitHub (@{project.publisher})
                  </a>
                  {project.packaging && (
                    <a className="button button-ghost" href="#installation">
                      Fedora RPM details <ArrowUpRight />
                    </a>
                  )}
                </>
              )}
            </div>
            {!project.repository && (
              <p className="repo-config-note">
                Repository URL is configurable in project metadata and will link directly once published.
              </p>
            )}
          </Reveal>

          <Reveal delay={0.12}>
            {project.heroVisual === "akmoji-picker" ? <AkmojiVisual /> : <RunnerTerminal />}
          </Reveal>
        </div>

        <div className="project-specs">
          {project.specs.map((spec) => (
            <div key={spec.label}>
              <span>{spec.label}</span>
              <b>
                {spec.live && <i className="live-dot" />}
                {spec.live ? ` ${spec.value}` : spec.value}
              </b>
            </div>
          ))}
        </div>
      </section>

      <section className="project-overview shell">
        <Reveal>
          <div className="section-label"><span>01</span><i />The briefing</div>
          <div className="overview-layout">
            <h2>{project.overviewHeading.line1}<br /><em>{project.overviewHeading.line2}</em></h2>
            <p>{project.extendedDescription}</p>
          </div>
        </Reveal>
      </section>

      <section className="capabilities-section">
        <div className="shell">
          <div className="section-label"><span>02</span><i />Capabilities</div>
          <div className="capabilities-grid">
            {project.features.map((feature, index) => (
              <Reveal key={feature.marker} delay={index * 0.05} className="capability">
                <span>{feature.marker}</span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {hasConfigAndKeys && (
        <section className="project-details shell">
          <div className="details-grid">
            <Reveal>
              <div className="section-label"><span>03</span><i />Configuration</div>
              <h2>Shape the<br /><em>runner to fit.</em></h2>
              <div className="config-list">
                {project.configuration!.map((config) => (
                  <div key={config.key}>
                    <code>{config.key}</code>
                    <b>{config.value}</b>
                    <span>{config.detail}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="section-label"><span>04</span><i />Controls</div>
              <h2>Stay in<br /><em>the keyboard.</em></h2>
              <div className="key-list">
                {project.keybindings!.map((binding) => (
                  <div key={binding.action}>
                    <b>{binding.action}</b>
                    <span><kbd>{binding.windows}</kbd><small>Windows / Linux</small></span>
                    <span><kbd>{binding.mac}</kbd><small>macOS</small></span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {hasTechAndDesktop && (
        <section className="project-details shell">
          <div className="details-grid">
            <Reveal>
              <div className="section-label"><span>03</span><i />Technology stack</div>
              <h2>Native toolkit,<br /><em>minimal footprint.</em></h2>
              <div className="stack-list">
                {project.technologyDetails!.map((tech) => (
                  <div key={tech.name}>
                    <div>
                      <b>{tech.name}</b>
                      <span>{tech.role}</span>
                    </div>
                    <em>{tech.layer}</em>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="section-label"><span>04</span><i />Desktop integration</div>
              <h2>Built for<br /><em>X11 &amp; Wayland.</em></h2>
              <div className="integration-list">
                {project.desktopIntegration!.map((item) => (
                  <div key={item.label}>
                    <div>
                      <b>{item.label}</b>
                      <span>{item.detail}</span>
                    </div>
                    <em>{item.value}</em>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {(project.storage || project.packaging) && (
        <section className="linux-system-section" id="installation">
          <div className="shell system-grid">
            {project.storage && (
              <Reveal className="system-panel">
                <div className="section-label"><span>05</span><i />Storage &amp; persistence</div>
                <h2>Local state,<br /><em>under your home.</em></h2>
                <p className="system-summary">{project.storage.summary}</p>
                <div className="storage-meta">
                  <div>
                    <span>Database engine</span>
                    <b>{project.storage.engine}</b>
                  </div>
                  <div>
                    <span>Database path</span>
                    <code>{project.storage.databasePath}</code>
                  </div>
                  <div>
                    <span>Stored records</span>
                    <b>{project.storage.records.join(" · ")}</b>
                  </div>
                </div>
              </Reveal>
            )}

            {project.packaging && (
              <Reveal delay={0.08} className="system-panel">
                <div className="section-label"><span>{project.storage ? "06" : "05"}</span><i />Fedora RPM &amp; installation</div>
                <h2>Packaged for<br /><em>Fedora Linux.</em></h2>
                <div className="storage-meta">
                  <div>
                    <span>Package name</span>
                    <b>{project.packageName ?? project.shortName}</b>
                  </div>
                  <div>
                    <span>RPM artifact</span>
                    <code>{project.packaging.artifact}</code>
                  </div>
                  <div>
                    <span>Target platform</span>
                    <b>{project.packaging.targetPlatform}</b>
                  </div>
                </div>
                <p className="packaging-note">{project.packaging.statusNote}</p>
                <div className="install-steps">
                  {project.packaging.installationNotes.map((item) => (
                    <div key={item.step} className="install-step">
                      <span>{item.step}</span>
                      <div>
                        <b>{item.title}</b>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="packaging-cta">
                  {project.releaseUrl ? (
                    <a className="text-link" href={project.releaseUrl} target="_blank" rel="noreferrer">
                      Download RPM release <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="repo-config-note">{project.packaging.repositoryNote}</span>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      <section className="release-section">
        <div className="shell">
          <Reveal>
            <div className="section-label"><span>{releaseSectionIndex}</span><i />Release log</div>
            <div className="release-layout">
              <h2>Change, recorded<br /><em>with intent.</em></h2>
              <div>
                {project.releases.map((release) => (
                  <div className="release-item" key={release.version}>
                    <span>v{release.version}</span>
                    <ul>
                      {release.changes.map((change) => (
                        <li key={change}>{change}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="requirements-section shell">
        <Reveal className="requirements-frame">
          <div>
            <span className="eyebrow">Local requirements</span>
            <h2>
              {project.requirementsHeading?.line1 ?? "Bring your"}
              <br />
              <em>{project.requirementsHeading?.line2 ?? "own toolchain."}</em>
            </h2>
          </div>
          <div>
            {project.requirements.map((requirement, index) => (
              <p key={requirement}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {requirement}
              </p>
            ))}
          </div>
          {project.repository ? (
            <a href={project.repository} target="_blank" rel="noreferrer" className="text-link">
              Read the repository <ArrowUpRight />
            </a>
          ) : (
            <a href={project.publisherUrl} target="_blank" rel="noreferrer" className="text-link">
              Follow @{project.publisher} on GitHub <ArrowUpRight />
            </a>
          )}
        </Reveal>
      </section>
    </main>
  );
}
