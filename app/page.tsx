import Link from "next/link";
import { CopyEmailButton } from "../components/copy-email-button";
import { Footer } from "../components/footer";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/icons";
import { Navbar } from "../components/navbar";
import { ProjectsShowcase } from "../components/projects-showcase";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "../data/portfolio";

export default function Home() {
  const featured = PROJECTS[0];

  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="hero-grid">
            <div>
              <div className="status-pill">
                <span className="status-pulse" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="hero-title">
                {PROFILE.heroHeadlineTop}
                <span className="hero-title-accent">{PROFILE.heroHeadlineAccent}</span>
              </h1>

              <p className="hero-summary">{PROFILE.heroSummary}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn-primary">
                  <span>Explore Projects</span>
                  <ArrowRightIcon className="icon-xs" />
                </a>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Resume PDF</span>
                  <ArrowUpRightIcon className="icon-xs" />
                </a>

                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="hero-links-row">
                <span>{PROFILE.location}</span>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRightIcon className="icon-xs" />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRightIcon className="icon-xs" />
                </a>
              </div>
            </div>

            <aside className="snapshot-panel" aria-label="Engineer Snapshot">
              <div className="snapshot-header">
                <div className="snapshot-identity">
                  <strong>{PROFILE.name}</strong>
                  <span>{PROFILE.role}</span>
                </div>
                <span className="snapshot-badge">B.Tech &apos;28</span>
              </div>

              <div className="metrics-grid">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="metric-box">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="snapshot-focus">
                <p className="mini-label">LATEST FLAGSHIP BUILD</p>
                <p className="snapshot-focus-title">{featured.title}</p>
                <p className="snapshot-focus-desc">{featured.tagline}</p>
                <Link href={`/projects/${featured.slug}`} className="snapshot-focus-link">
                  <span>Read case study</span>
                  <ArrowRightIcon className="icon-xs" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="section-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">01 // ABOUT &amp; EXPERIENCE</p>
              <h2 className="section-heading">{PROFILE.aboutHeadline}</h2>
            </div>
            <p className="section-subcopy">
              Combining algorithmic problem solving with practical product engineering and applied
              data analytics.
            </p>
          </div>

          <div className="bento-two-col">
            <article className="panel-card">
              <h3>About Me</h3>
              <p className="panel-body">{PROFILE.aboutBody}</p>
              <div className="about-meta-row">
                <span className="meta-chip">Python &amp; TypeScript</span>
                <span className="meta-chip">Full-Stack AI</span>
                <span className="meta-chip">Data Pipelines</span>
                <span className="meta-chip">600+ CodeChef</span>
              </div>
            </article>

            <article id="experience" className="panel-card">
              <div className="experience-top">
                <div>
                  <h3>{EXPERIENCE.role}</h3>
                  <p className="experience-company">
                    {EXPERIENCE.company} · {EXPERIENCE.mode}
                  </p>
                </div>
                <span className="period-pill">{EXPERIENCE.period}</span>
              </div>

              <p className="panel-body">{EXPERIENCE.summary}</p>

              <ul className="highlight-list">
                {EXPERIENCE.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="projects" className="section-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">02 // SELECTED WORK</p>
              <h2 className="section-heading">Projects built to solve real problems.</h2>
            </div>
            <p className="section-subcopy">
              Filter by domain or open any case study to inspect architecture, key features, and
              source repositories.
            </p>
          </div>

          <ProjectsShowcase />
        </section>

        <section id="skills" className="section-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">03 // TECHNICAL STACK</p>
              <h2 className="section-heading">Tools I ship with.</h2>
            </div>
            <p className="section-subcopy">
              From Python ML notebooks and Streamlit data apps to Next.js interfaces and Dockerized
              FastAPI services.
            </p>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <article key={group.index} className="panel-card">
                <div className="skill-card-head">
                  <h3>{group.title}</h3>
                  <span className="mono-index">{group.index}</span>
                </div>
                <p className="skill-card-desc">{group.description}</p>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="credentials" className="section-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">04 // CREDENTIALS</p>
              <h2 className="section-heading">Education &amp; Certifications.</h2>
            </div>
          </div>

          <div className="credentials-layout">
            <article className="panel-card education-panel">
              <p className="period-pill">{EDUCATION.period}</p>
              <h3 style={{ marginTop: 16 }}>{EDUCATION.degree}</h3>
              <p className="experience-company" style={{ marginBottom: 10 }}>
                {EDUCATION.field}
              </p>
              <p className="panel-body">{EDUCATION.institution}</p>
              <div className="cgpa-badge">{EDUCATION.cgpa}</div>
            </article>

            <div className="certifications-grid">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.number} className="cert-card">
                  <span className="mono-index">{cert.number}</span>
                  <h4>{cert.title}</h4>
                  <p>
                    {cert.issuer} · {cert.date}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-block">
          <div className="contact-banner">
            <p className="section-eyebrow">05 // LET&apos;S CONNECT</p>
            <h2>Open to internships &amp; impactful builds.</h2>
            <p>
              Looking for software engineering, data analytics, or applied AI internship
              opportunities where I can contribute immediately and learn fast.
            </p>

            <div className="contact-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                <span>Email {PROFILE.shortName}</span>
                <ArrowUpRightIcon className="icon-xs" />
              </a>
              <CopyEmailButton email={PROFILE.email} />
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="icon-xs" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
