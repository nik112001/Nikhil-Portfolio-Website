import Sidebar from "./components/Sidebar";
import RevealWrapper from "./components/RevealWrapper";
import { hero, about, experience, projects, skills, contact, profile, lastUpdated } from "./data/content";

type Segment = { text: string; strong?: boolean };

function RichText({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((s, i) => (s.strong ? <strong key={i}>{s.text}</strong> : <span key={i}>{s.text}</span>))}
    </>
  );
}

const delays = ["", "d1", "d2"];

export default function Home() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <main className="main">
        {/* ── HERO ── */}
        <section className="section hero" id="hero">
          <div className="hero-pre">
            {hero.pre} <span>{hero.preHighlight}</span>
          </div>
          <h1>
            {profile.firstName}
            <span className="line2">{profile.lastName}.</span>
          </h1>
          <p className="hero-sub">
            <RichText segments={hero.sub} />
          </p>
          <div className="hero-btns">
            <a href="#experience" className="btn btn-accent">
              See my work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
          <div className="hero-chips">
            {hero.chips.map((chip) => (
              <span key={chip} className="chip">{chip}</span>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="section" id="about">
          <div className="section-tag">01 — about</div>
          <div className="section-h">
            Who I <em>am</em>
          </div>
          <div className="about-body">
            <RevealWrapper>
              <div className="about-text">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>
                    <RichText segments={p} />
                  </p>
                ))}
              </div>
            </RevealWrapper>
            <RevealWrapper delay="d1">
              <div className="about-cards">
                {about.cards.map((card) => (
                  <div key={card.label} className="about-card">
                    <div className="about-card-label">{card.label}</div>
                    <div className="about-card-value">{card.value}</div>
                  </div>
                ))}
              </div>
            </RevealWrapper>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section className="section" id="experience">
          <div className="section-tag">02 — experience</div>
          <div className="section-h">
            Where I&apos;ve <em>worked</em>
          </div>
          <div className="exp-list">
            {experience.map((job) => (
              <RevealWrapper key={`${job.company}-${job.role}`}>
                <div className="exp-item">
                  <div>
                    <div className="exp-co">{job.company}</div>
                    <div className="exp-date">{job.dates}</div>
                    <span className={`exp-badge ${job.badge.kind}`}>{job.badge.label}</span>
                  </div>
                  <div>
                    <div className="exp-role">{job.role}</div>
                    {job.points.length > 0 && (
                      <ul className="exp-points">
                        {job.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section className="section" id="projects">
          <div className="section-tag">03 — projects</div>
          <div className="section-h">
            What I&apos;m <em>building</em>
          </div>
          <div className="skills-body">
            {projects.map((proj, i) => (
              <RevealWrapper key={proj.name} delay={delays[i % 3]}>
                <a
                  href={proj.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="skill-block project-card"
                  style={{ height: "100%" }}
                >
                  <div className="skill-title">
                    {proj.name}
                    {proj.status && <span className="exp-badge int project-status">{proj.status}</span>}
                  </div>
                  <p className="project-desc">{proj.description}</p>
                  <div className="skill-tags">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                  </div>
                </a>
              </RevealWrapper>
            ))}
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section className="section" id="skills">
          <div className="section-tag">04 — skills</div>
          <div className="section-h">
            What I <em>use</em>
          </div>
          <div className="skills-body">
            {skills.map((block, i) => (
              <RevealWrapper key={block.title} delay={delays[i % 3]}>
                <div className="skill-block" style={{ height: "100%" }}>
                  <div className="skill-title">{block.title}</div>
                  <div className="skill-tags">
                    {block.tags.map((tag) => (
                      <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="section" id="contact">
          <div className="section-tag">05 — contact</div>
          <div className="section-h">
            Let&apos;s <em>talk.</em>
          </div>
          <div className="contact-body">
            <RevealWrapper>
              <p className="contact-intro">{contact.intro}</p>
            </RevealWrapper>
            <RevealWrapper delay="d1">
              <div className="contact-big-links">
                {contact.links.map((link) => (
                  <a
                    key={link.type}
                    href={link.href}
                    className="clink-big"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    <div className="clink-big-left">
                      <span className="clink-big-type">{link.type}</span>
                      <span className="clink-big-val">{link.val}</span>
                    </div>
                    <span className="clink-big-arrow">→</span>
                  </a>
                ))}
              </div>
            </RevealWrapper>
          </div>
        </section>

        <footer>
          <p>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · Updated {lastUpdated}
          </p>
          <p>{profile.footerNote}</p>
        </footer>
      </main>
    </div>
  );
}
