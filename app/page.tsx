import { CopyEmailButton } from "../components/copy-email-button";
import { Footer } from "../components/footer";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/icons";
import { Navbar } from "../components/navbar";
import { Portrait3DStage } from "../components/portrait-3d-stage";
import { ProjectsShowcase } from "../components/projects-showcase";
import { TiltCard } from "../components/tilt-card";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
} from "../data/portfolio";

export default function Home() {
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

            <aside aria-label="3D Portrait and Engineer Snapshot">
              <Portrait3DStage />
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
            <TiltCard maxTilt={5}>
              <article className="panel-card h-full">
                <h3>About Me</h3>
                <p className="panel-body">{PROFILE.aboutBody}</p>
                <div className="about-meta-row">
                  <span className="meta-chip">Python &amp; TypeScript</span>
                  <span className="meta-chip">Full-Stack AI</span>
                  <span className="meta-chip">Data Pipelines</span>
                  <span className="meta-chip">600+ CodeChef</span>
                </div>
              </article>
            </TiltCard>

            <TiltCard maxTilt={5}>
              <article id="experience" className="panel-card h-full">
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
            </TiltCard>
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
              <TiltCard key={group.index} maxTilt={5}>
                <article className="panel-card h-full">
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
              </TiltCard>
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
            <TiltCard maxTilt={5}>
              <article className="panel-card education-panel">
                <p className="period-pill">{EDUCATION.period}</p>
                <h3 style={{ marginTop: 16 }}>{EDUCATION.degree}</h3>
                <p className="experience-company" style={{ marginBottom: 10 }}>
                  {EDUCATION.field}
                </p>
                <p className="panel-body">{EDUCATION.institution}</p>
                <div className="cgpa-badge">{EDUCATION.cgpa}</div>
              </article>
            </TiltCard>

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
          <TiltCard maxTilt={3}>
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
          </TiltCard>
        </section>
      </main>

      <Footer />
    </div>
  );
}
