import { CONTACT } from "@/lib/content/contact";
import { IDENTITY } from "@/lib/content/identity";
import { PORTFOLIO_SECTIONS } from "@/lib/content/sections";
import { PROJECTS } from "@/lib/projects";
import { SKILL_DRAWERS } from "@/lib/content/skills";
import { siteConfig } from "@/lib/site";

/**
 * Server-rendered portfolio summary for crawlers and no-JS users.
 * Visually hidden; the 3D room experience remains the primary UI.
 */
export function CrawlableContent() {
  return (
    <article
      id="portfolio-summary"
      className="sr-only"
      aria-label="Portfolio summary"
    >
      <header>
        <h1>{IDENTITY.name}</h1>
        <p>{IDENTITY.title}</p>
        <p>{IDENTITY.location}</p>
      </header>

      <p>{IDENTITY.bio}</p>

      <section aria-labelledby="highlights-heading">
        <h2 id="highlights-heading">Highlights</h2>
        <ul>
          {IDENTITY.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <ul>
          {PROJECTS.map((project) => (
            <li key={project.slug}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        {SKILL_DRAWERS.map((drawer) => (
          <div key={drawer.id}>
            <h3>{drawer.label}</h3>
            <p>{drawer.items.join(", ")}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="sections-heading">
        <h2 id="sections-heading">Portfolio sections</h2>
        <p>
          Explore {siteConfig.name}&apos;s interactive 3D portfolio room — each
          object opens a section with more detail.
        </p>
        <ul>
          {PORTFOLIO_SECTIONS.map((section) => (
            <li key={section.id}>
              <h3>{section.label}</h3>
              <p>{section.tagline}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>{CONTACT.message}</p>
        <p>
          Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
        <p>
          GitHub: <a href={CONTACT.github}>{CONTACT.github}</a>
        </p>
        <p>
          LinkedIn: <a href={CONTACT.linkedin}>{CONTACT.linkedin}</a>
        </p>
      </section>
    </article>
  );
}
