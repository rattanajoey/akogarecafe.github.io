import React from "react";
import CafePageIntro from "../Site/CafePageIntro";

const startEngineSkills = [
  ["Next.js", "Experienced", "Built investor-facing experiences with server rendering, code splitting, caching, and API integration."],
  ["React", "Expert", "Built reusable interfaces for discovery, offering pages, navigation, and investor workflows."],
  ["React Query", "Experienced", "Used React Query for data fetching, caching, and synchronization."],
  ["Material-UI (MUI)", "Experienced", "Built responsive interfaces with Material UI and customized component themes."],
  ["Design System", "Expert", "Maintained reusable UI components and centralized regulatory disclosures across four page layouts."],
  ["Figma", "Intermediate", "Translated Figma mockups into production interfaces."],
  ["Webflow", "Expert", "Built and maintained responsive Webflow sites with animations and custom interactions."],
  ["Builder.io", "Experienced", "Built marketing campaign pages with Builder.io for StartEngine."],
  ["AI-Assisted Development & Research", "Experienced", "Used Claude, Codex, Cursor, Devin, and MCPs for research, debugging, and human-approved engineering workflows."],
  ["SEO & Content Quality", "Expert", "Worked on technical SEO, including sitemaps, hreflang, canonicals, and restoring links to orphaned offering pages."],
  ["Data Accuracy & Pattern Recognition", "Experienced", "Repaired visitor classification and purchase tracking, using event data and PostHog to investigate discrepancies."],
];

const isbxDevelopmentSkills = [
  ["TypeScript", "Intermediate", "Built a warehouse management web app with TypeScript and Node.js."],
  ["React", "Expert", "Developed reusable components, hooks, and state management."],
  ["React Native", "Intermediate", "Launched a mobile platform from scratch with device integration and API communication."],
  ["Node.js", "Intermediate", "Delivered a data-centric warehouse management application with Node.js and TypeScript."],
];

const isbxTestingSkills = [
  ["Manual & Automated Testing", "Intermediate", "Conducted functional, regression, and UI tests across web & mobile apps."],
  ["Test Case Development", "Intermediate", "Designed and executed structured test cases to ensure software reliability."],
];

function ExperienceEntry({ dates, role, url, skills, children }) {
  return (
    <article className="cafe-experience-entry">
      <p className="cafe-experience-dates">{dates}</p>
      <div>
        <h3><a href={url} target="_blank" rel="noopener noreferrer">{role} <span aria-hidden="true">↗</span></a></h3>
        {children}
        {skills && (
          <details>
            <summary>Skills used</summary>
            <dl>
              {skills.map(([title, level, description]) => (
                <div key={title}>
                  <dt>{title} <span>{level}</span></dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </div>
    </article>
  );
}

export default function PortfolioSection() {
  return (
    <div className="cafe-width cafe-section-content">
      <CafePageIntro description="Frontend product engineer working across experimentation, performance and reliable financial workflows.">
        Joey <span>Rattana</span>
      </CafePageIntro>

      <div className="cafe-portfolio">
        <section className="cafe-portfolio-profile" aria-label="Engineering profile">
          <p>
            I&apos;m a <strong>frontend product engineer</strong> with 6+ years across front-end,
            full-stack, and QA. I build investor experiences with <strong>React, Next.js,
            and TypeScript</strong>, focusing on experimentation, performance, and reliable financial workflows.
          </p>
          <p>
            Previously, I worked as a <strong>Software Engineer at StartEngine</strong>, where I
            was the sole engineer on the investor-facing website redesign and built an in-house
            experimentation agent. My work also covered analytics, regulatory disclosures, campaign
            pages, and investor account workflows.
          </p>
          <p>
            Outside engineering, I&apos;m into anime, gaming, music, collecting, filming, and content
            creation. Akogare Cafe brings those interests together through games, music, and community projects.
          </p>
        </section>

        <section className="cafe-experience" aria-labelledby="cafe-experience-title">
          <h2 id="cafe-experience-title">Experience</h2>
          <ExperienceEntry
            dates="Jan 2022 – Oct 2026"
            role="Software Engineer · StartEngine"
            url="https://www.startengine.com/"
            skills={startEngineSkills}
          >
            <ul>
              <li><strong>Investor experience redesign.</strong> Sole engineer on the redesign of discovery, offering pages, navigation, and a targeted Private experience. A conclusive A/B test with about 10,400 participants guided rollout.</li>
              <li><strong>Experimentation agent.</strong> Built an in-house agent that replaced a vendor tool and helped plan, size, and monitor A/B tests. Marketing used it to analyze 5+ distinct experiments, with human approval.</li>
              <li><strong>Analytics accuracy.</strong> Improved purchase-amount tracking from 60.6% to 98.5% of events. Restored new/returning visitor classification to 100% coverage in a post-deploy sample.</li>
              <li><strong>Performance and discovery.</strong> Used code splitting, caching, and SSR to speed up key pages. Restored internal links to 1,541 offering pages orphaned by an SEO regression.</li>
            </ul>
            <p><strong>Additional toolkit:</strong> A/B testing, PostHog, Builder.io campaign pages, Playwright, SSR/ISR, accessibility, and API integration.</p>
          </ExperienceEntry>

          <ExperienceEntry
            dates="Apr 2019 – Dec 2019"
            role="Junior Software Developer (Full Stack) · ISBX"
            url="https://www.isbx.com/"
            skills={isbxDevelopmentSkills}
          >
            <p>Launched a React Native mobile platform from scratch with device and API integration. Delivered a data-centric warehouse management web app using Node.js and TypeScript from Figma mockups.</p>
          </ExperienceEntry>

          <ExperienceEntry
            dates="Aug 2018 – Apr 2019"
            role="Quality Assurance Tester · ISBX"
            url="https://www.isbx.com/"
            skills={isbxTestingSkills}
          >
            <p>Tested front-end and back-end releases across multiple apps before launch.</p>
          </ExperienceEntry>

          <ExperienceEntry
            dates="Jul 2017 – Jan 2018"
            role="Web Search Evaluator · Appen Global"
            url="https://www.appen.com/"
          >
            <p>Rated search results, ads, and content quality to improve relevance.</p>
          </ExperienceEntry>
        </section>
      </div>
    </div>
  );
}
