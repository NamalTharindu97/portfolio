import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ContactRound,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolio, siteUrl } from "@/data/portfolio";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  url: siteUrl,
  jobTitle: portfolio.role,
  email: `mailto:${portfolio.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Colombo",
    addressCountry: "LK",
  },
  sameAs: [portfolio.social.github, portfolio.social.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sri Lanka Institute of Information Technology",
  },
  knowsAbout: portfolio.primaryStack,
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#top" aria-label="Namal Tharindu, home">
            <span className="brand-mark">NT</span>
            <span className="brand-name">Namal Tharindu</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact">
              Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>

          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
              <a href="#contact">Contact</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-grid" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow status-line">
                <span className="status-dot" /> {portfolio.availability}
              </div>
              <h1>
                Engineering reliable products from <span>interface</span> to infrastructure.
              </h1>
              <p className="hero-intro">
                I&apos;m {portfolio.name}. I turn complex requirements into maintainable
                web applications, backend services, APIs and cloud systems, backed by
                more than three years of production engineering experience.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore my work <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href={`mailto:${portfolio.email}`}>
                  Contact me <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                {portfolio.resumeUrl ? (
                  <a className="text-link" href={portfolio.resumeUrl} download>
                    <Download size={16} aria-hidden="true" /> Download resume
                  </a>
                ) : (
                  <span className="text-link text-link-disabled" title="Add public/resume.pdf to enable">
                    <Download size={16} aria-hidden="true" /> Resume coming soon
                  </span>
                )}
              </div>
              <div className="hero-meta">
                <span><MapPin size={15} aria-hidden="true" /> {portfolio.location}</span>
                <span><BriefcaseBusiness size={15} aria-hidden="true" /> 3+ years experience</span>
              </div>
            </div>

            <div className="portrait-wrap">
              <div className="portrait-index" aria-hidden="true">01 / PROFILE</div>
              <div className="portrait-frame">
                <Image
                  src={portfolio.profileImage}
                  alt="Namal Tharindu, Software Engineer"
                  width={800}
                  height={1000}
                  priority
                />
              </div>
              <div className="portrait-caption">
                <span>Software Engineer</span>
                <span>Colombo / LK</span>
              </div>
            </div>
          </div>

          <div className="container stack-ribbon" aria-label="Primary technologies">
            <span className="eyebrow">Core toolkit</span>
            <div>
              {portfolio.primaryStack.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
          </div>
        </section>

        <section className="highlights" aria-label="Professional highlights">
          <div className="container highlight-grid">
            {portfolio.highlights.map((highlight, index) => (
              <div className="highlight" key={highlight.label}>
                <span className="highlight-index">0{index + 1}</span>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section project-section" id="work">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">Selected work / 01</span>
                <h2>One product. Every layer.</h2>
              </div>
              <p>
                Product thinking, system design and hands-on implementation brought
                together in one independent build.
              </p>
            </div>

            <article className="project-card">
              <div className="project-visual">
                <Image
                  className="admin-screen"
                  src={portfolio.project.images[0]}
                  alt="NomNom LK administration dashboard showing platform analytics"
                  width={1920}
                  height={989}
                  unoptimized
                />
                <Image
                  className="mobile-screen"
                  src={portfolio.project.images[1]}
                  alt="NomNom LK mobile app showing food offers and restaurant deals"
                  width={622}
                  height={1264}
                  unoptimized
                />
              </div>

              <div className="project-content">
                <span className="eyebrow accent">{portfolio.project.eyebrow}</span>
                <h3>{portfolio.project.name}</h3>
                <p className="project-lead">{portfolio.project.description}</p>
                <p>{portfolio.project.detail}</p>

                <div className="project-stack">
                  {portfolio.project.stack.map((tool) => <span key={tool}>{tool}</span>)}
                </div>

                <ul className="feature-list">
                  {portfolio.project.features.map((feature) => (
                    <li key={feature}><ArrowRight size={15} aria-hidden="true" /> {feature}</li>
                  ))}
                </ul>

                <div className="project-links">
                  <a href={portfolio.project.live} target="_blank" rel="noreferrer">
                    Live admin portal <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a href={portfolio.project.github} target="_blank" rel="noreferrer">
                    Source on GitHub <Code2 size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            <div className="architecture" aria-label="NomNom LK architecture">
              <span className="eyebrow">System shape</span>
              <div className="architecture-flow">
                <span>Flutter app</span><ArrowRight aria-hidden="true" />
                <span>Go REST API</span><ArrowRight aria-hidden="true" />
                <span>PostgreSQL + Redis</span><ArrowRight aria-hidden="true" />
                <span>Docker + CI/CD</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container experience-grid">
            <div className="section-heading sticky-heading">
              <span className="eyebrow">Experience / 2023-now</span>
              <h2>Ownership beyond the merge.</h2>
              <p>
                Working across delivery and support, with ownership extending beyond
                the merge to deployment, monitoring and diagnosis.
              </p>
            </div>

            <article className="experience-card">
              <div className="experience-topline">
                <div>
                  <span className="eyebrow">Current role</span>
                  <h3>{portfolio.experience.role}</h3>
                  <p>{portfolio.experience.company}</p>
                </div>
                <div className="experience-date">
                  <span>{portfolio.experience.period}</span>
                  <span>{portfolio.experience.location}</span>
                </div>
              </div>
              <p className="experience-summary">{portfolio.experience.summary}</p>
              <div className="responsibility-list">
                {portfolio.experience.areas.map((area, index) => (
                  <div key={area}>
                    <span>0{index + 1}</span>
                    <p>{area}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">Expertise / What I do</span>
                <h2>Built across the product lifecycle.</h2>
              </div>
              <p>
                From interface details to service boundaries and production telemetry,
                I work where the system needs attention.
              </p>
            </div>

            <div className="capability-grid">
              {portfolio.capabilities.map((capability) => (
                <article className="capability" key={capability.title}>
                  <span className="capability-number">{capability.number}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <div className="tool-list">
                    {capability.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </article>
              ))}
            </div>

            <div className="stack-table">
              <div>
                <span className="eyebrow">Primary stack</span>
                <div className="large-tags">
                  {portfolio.primaryStack.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </div>
              <div>
                <span className="eyebrow">Additional experience</span>
                <div className="large-tags muted-tags">
                  {portfolio.additionalStack.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section principles-section">
          <div className="container">
            <div className="section-heading compact-heading">
              <span className="eyebrow">How I work</span>
              <h2>Pragmatic engineering. No fragile shortcuts.</h2>
            </div>
            <div className="principle-grid">
              {portfolio.principles.map((principle, index) => (
                <article key={principle.title}>
                  <span>0{index + 1}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div>
              <span className="eyebrow">About / Beyond the stack</span>
              <h2>Curious about the whole system, not just my layer.</h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I&apos;m a Software Engineer based in Sri Lanka, interested in building
                useful products and improving the systems that teams already rely on.
              </p>
              <p>
                My work spans frontend development, backend services, databases,
                authentication, cloud infrastructure and production support. Outside
                of work, I build personal products and deepen my skills in system
                design, Java, Go and cloud-native engineering.
              </p>

              <div className="education-card">
                <span className="eyebrow">Education</span>
                <h3>BSc (Hons) in Information Technology</h3>
                <p>Specialising in Software Engineering</p>
                <div>
                  <span>SLIIT</span>
                  <span>Graduated June 2024</span>
                  <span>GPA 3.08 / 4.00</span>
                </div>
              </div>

              <div className="learning-row">
                <span className="eyebrow">Currently strengthening</span>
                <p>System design / Terraform / AWS / Cloud-native applications</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow">Have a role or idea in mind?</span>
              <h2>Let&apos;s build something that holds up in production.</h2>
            </div>
            <div className="contact-actions">
              <a className="contact-email" href={`mailto:${portfolio.email}`}>
                <span>Email me</span>
                {portfolio.email}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="social-links">
                <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer">
                  <ContactRound size={18} aria-hidden="true" /> LinkedIn
                </a>
                <a href={portfolio.social.github} target="_blank" rel="noreferrer">
                  <Code2 size={18} aria-hidden="true" /> GitHub
                </a>
                <a href={`mailto:${portfolio.email}`}>
                  <Mail size={18} aria-hidden="true" /> Email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <a className="brand" href="#top">
            <span className="brand-mark">NT</span>
            <span className="brand-name">Namal Tharindu</span>
          </a>
          <p>Software Engineer / Colombo, Sri Lanka</p>
          <a href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  );
}
