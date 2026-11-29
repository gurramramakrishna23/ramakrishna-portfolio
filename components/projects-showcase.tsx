"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, SparklesIcon } from "./icons";
import { TiltCard } from "./tilt-card";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack & AI",
  "Data & ML",
  "Computer Vision",
  "Web",
];

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const featured = filtered.find((project) => project.featured);
  const rest = featured ? filtered.filter((p) => p.slug !== featured.slug) : filtered;

  return (
    <div className="projects-showcase">
      <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {featured && (
        <TiltCard maxTilt={4} className="featured-tilt-wrap">
          <article className="featured-project-card">
            <div className="featured-project-top">
              <div className="featured-badges">
                <span className="featured-pill">
                  <SparklesIcon className="icon-xs" />
                  <span>Featured Build</span>
                </span>
                <span className="category-pill">{featured.category}</span>
              </div>
              <span className="mono-index">{featured.number}</span>
            </div>

            <div className="featured-project-body">
              <div>
                <h3>{featured.title}</h3>
                <p className="featured-tagline">{featured.tagline}</p>
                <p className="project-summary">{featured.summary}</p>
              </div>

              <div className="featured-highlights-box">
                <p className="mini-label">KEY HIGHLIGHTS</p>
                <ul className="highlight-list">
                  {featured.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="featured-project-footer">
              <div className="tag-row">
                {featured.tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="card-actions">
                <Link href={`/projects/${featured.slug}`} className="btn-primary btn-sm">
                  <span>Case Study</span>
                  <ArrowRightIcon className="icon-xs" />
                </Link>
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-sm"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon className="icon-xs" />
                </a>
              </div>
            </div>
          </article>
        </TiltCard>
      )}

      {rest.length > 0 && (
        <div className="projects-grid">
          {rest.map((project) => (
            <TiltCard key={project.slug} maxTilt={6} className="project-tilt-wrap">
              <article className="project-card h-full">
                <div className="project-card-head">
                  <span className="mono-index">{project.number}</span>
                  <span className="category-pill">{project.category}</span>
                </div>

                <h3>{project.shortTitle}</h3>
                <p className="project-tagline">{project.tagline}</p>
                <p className="project-summary">{project.summary}</p>

                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <Link href={`/projects/${project.slug}`} className="card-link">
                    <span>Case Study</span>
                    <ArrowRightIcon className="icon-xs" />
                  </Link>

                  <div className="project-external-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="external-chip live-chip"
                      >
                        <span>Live</span>
                        <ArrowUpRightIcon className="icon-xs" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="external-chip"
                    >
                      <span>Code</span>
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      )}
    </div>
  );
}
