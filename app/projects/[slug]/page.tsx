import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "../../../components/footer";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "../../../components/icons";
import { Navbar } from "../../../components/navbar";
import { getProjectBySlug, PROFILE, PROJECTS } from "../../../data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found | ${PROFILE.name}`,
    };
  }

  return {
    title: `${project.shortTitle} | ${PROFILE.name}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="case-hero">
          <Link href="/#projects" className="back-pill">
            <ArrowLeftIcon className="icon-xs" />
            <span>Back to Projects</span>
          </Link>

          <div className="case-meta-row">
            <span className="mono-index">PROJECT {project.number}</span>
            <span className="category-pill">{project.category}</span>
          </div>

          <h1 className="case-title">{project.title}</h1>
          <p className="case-tagline">{project.tagline}</p>
          <p className="case-summary">{project.summary}</p>

          <div className="hero-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>{project.liveLabel ?? "Open Live App"}</span>
                <ArrowUpRightIcon className="icon-xs" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={project.liveUrl ? "btn-secondary" : "btn-primary"}
            >
              <span>View Source on GitHub</span>
              <ArrowUpRightIcon className="icon-xs" />
            </a>
            <Link href="/#projects" className="btn-ghost">
              <span>All Projects</span>
            </Link>
          </div>
        </section>

        <section className="section-block">
          <p className="section-eyebrow">01 // OVERVIEW</p>
          <div className="case-overview-grid">
            <div>
              <h2 className="section-heading">{project.overviewHeadline}</h2>
              <ul className="highlight-list" style={{ marginTop: 22 }}>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="case-overview-paragraphs">
              {project.overviewParagraphs.map((paragraph) => (
                <p key={paragraph} className="panel-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block">
          <p className="section-eyebrow">02 // KEY CAPABILITIES</p>
          <div className="feature-grid">
            {project.features.map((feature, index) => (
              <article key={feature.title} className="panel-card">
                <span className="mono-index">0{index + 1}</span>
                <h3 style={{ marginTop: 14 }}>{feature.title}</h3>
                <p className="panel-body">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <p className="section-eyebrow">03 // WORKFLOW</p>
          <div className="workflow-grid">
            {project.workflow.map((item) => (
              <article key={item.step} className="workflow-card">
                <span className="mono-index">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <p className="section-eyebrow">04 // TECH STACK</p>
          <div className="tag-row">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="section-block">
          <Link href={`/projects/${nextProject.slug}`} className="next-project-card">
            <div>
              <span className="mono-index">NEXT PROJECT</span>
              <h3>{nextProject.title}</h3>
            </div>
            <span className="btn-secondary btn-sm">
              <span>View Case Study</span>
              <ArrowRightIcon className="icon-xs" />
            </span>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
