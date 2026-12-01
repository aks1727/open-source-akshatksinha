"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowUpRight, GithubIcon, ProjectIcon, SearchIcon } from "@/components/icons";
import type { Project } from "@/types/project";

export default function ProjectDirectory({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("All technologies");
  const [category, setCategory] = useState("All categories");
  const technologies = [...new Set(projects.flatMap((project) => [...project.languages, ...project.technologies]))];
  const categories = [...new Set(projects.map((project) => project.category))];
  const results = useMemo(
    () =>
      projects.filter((project) => {
        const haystack = [
          project.name,
          project.shortName,
          project.packageName ?? "",
          project.description,
          project.extendedDescription,
          project.category,
          project.type,
          project.platform ?? "",
          ...project.technologies,
          ...project.languages,
        ]
          .join(" ")
          .toLowerCase();
        const projectTechnologies = [...project.languages, ...project.technologies];
        return (
          haystack.includes(query.trim().toLowerCase()) &&
          (technology === "All technologies" || projectTechnologies.includes(technology)) &&
          (category === "All categories" || project.category === category)
        );
      }),
    [projects, query, technology, category],
  );

  return (
    <div className="directory">
      <div className="directory-controls">
        <label className="search-field">
          <SearchIcon />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the registry"
            aria-label="Search projects"
          />
        </label>
        <label className="select-field">
          <span className="sr-only">Filter by technology</span>
          <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
            <option>All technologies</option>
            {technologies.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="select-field">
          <span className="sr-only">Filter by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All categories</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="registry-count">
        <span className="live-dot" /> {results.length} {results.length === 1 ? "project" : "projects"} indexed
      </div>
      <div className="project-grid">
        {results.map((project, index) => {
          const allTags = [...new Set([...project.languages, ...project.technologies])];
          const visibleTags = allTags.slice(0, 4);
          const remainingCount = allTags.length - visibleTags.length;
          return (
            <motion.article
              key={project.slug}
              className="project-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--x", `${event.clientX - bounds.left}px`);
                event.currentTarget.style.setProperty("--y", `${event.clientY - bounds.top}px`);
              }}
            >
              <div className="project-card-top">
                <span className="project-glyph">
                  <ProjectIcon icon={project.icon} />
                </span>
                <span className="status">
                  <i />
                  {project.status}
                </span>
              </div>
              <div>
                <p className="eyebrow">
                  {project.category} <span /> v{project.version}
                </p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
              </div>
              <div className="tag-row">
                {visibleTags.map((item) => (
                  <span key={item}>{item}</span>
                ))}
                {remainingCount > 0 && <span className="tag-more">+{remainingCount}</span>}
              </div>
              <div className="card-actions">
                <Link href={`/projects/${project.slug}`}>
                  View details <ArrowUpRight />
                </Link>
                {project.repository ? (
                  <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}>
                    <GithubIcon />
                  </a>
                ) : (
                  <span className="card-package-tag" title="Repository link pending publication">
                    {project.packageName ? `rpm / ${project.packageName}` : "local build"}
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      {results.length === 0 && (
        <div className="empty-state">
          <span>∅</span>
          <h3>No matching project</h3>
          <p>Try clearing a filter or searching for another technology.</p>
          <button
            onClick={() => {
              setQuery("");
              setTechnology("All technologies");
              setCategory("All categories");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
