"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, GithubIcon, ProjectIcon } from "@/components/icons";
import type { Project } from "@/types/project";

export default function HomeSpotlight({ projects }: { projects: Project[] }) {
  const defaultIndex = Math.max(
    0,
    projects.findIndex((project) => project.featured),
  );
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const active = projects[activeIndex] ?? projects[0];
  const isAkmoji = active.slug === "akmoji";

  const headline = isAkmoji
    ? { line1: "Pick emojis.", line2: "Stay in flow." }
    : { line1: "Run code.", line2: "Keep your flow." };

  const nodes = isAkmoji
    ? ["GTK4", "IBus", "SQLite"]
    : active.languages.slice(0, 3);

  const flowSteps = isAkmoji
    ? ["01 search", "02 select", "03 insert"]
    : ["01 input", "02 process", "03 output"];

  const schematicCode = isAkmoji ? "AKM/GTK-02" : "VAI/CP-01";
  const schematicLabel = isAkmoji ? "DESKTOP PICKER" : "EXECUTION SYSTEM";

  return (
    <div className="spotlight-wrapper">
      <div className="spotlight-bar">
        <div className="section-label">
          <span>01</span>
          <i />
          Project spotlight
        </div>
        <div className="spotlight-tabs" role="tablist" aria-label="Spotlight project selector">
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              className={activeIndex === index ? "is-active" : undefined}
              onClick={() => setActiveIndex(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span> {project.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="featured-layout">
        <div className="featured-copy">
          <p className="eyebrow">
            {active.type} <span /> v{active.version}
          </p>
          <h2>
            {headline.line1}
            <br />
            <em>{headline.line2}</em>
          </h2>
          <p className="large-copy">{active.extendedDescription}</p>
          <div className="meta-strip">
            <div>
              <span>{active.packageName ? "Package" : "Publisher"}</span>
              <b>{active.packageName ?? active.publisher}</b>
            </div>
            <div>
              <span>{active.platform ? "Platform" : "Category"}</span>
              <b>{active.platform ?? active.category}</b>
            </div>
            <div>
              <span>Status</span>
              <b>
                <i className="live-dot" /> {active.status}
              </b>
            </div>
          </div>
          <div className="feature-actions">
            <Link className="text-link" href={`/projects/${active.slug}`}>
              Enter project briefing <ArrowUpRight />
            </Link>
            {active.repository ? (
              <a className="text-link quiet" href={active.repository} target="_blank" rel="noreferrer">
                Repository <GithubIcon />
              </a>
            ) : (
              <Link className="text-link quiet" href={`/projects/${active.slug}#installation`}>
                Fedora RPM details <ArrowUpRight />
              </Link>
            )}
          </div>
        </div>

        <div className="feature-schematic">
          <div className="schematic-top">
            <span>{schematicCode}</span>
            <i />
            <span>{schematicLabel}</span>
          </div>
          <div className="schematic-core">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="core-mark">
              {isAkmoji ? <ProjectIcon icon="akmoji" /> : ">_"}
            </div>
            <span className="node node-a">{nodes[0]}</span>
            <span className="node node-b">{nodes[1]}</span>
            <span className="node node-c">{nodes[2]}</span>
          </div>
          <div className="schematic-bottom">
            <span>{flowSteps[0]}</span>
            <i />
            <span>{flowSteps[1]}</span>
            <i />
            <span>{flowSteps[2]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
