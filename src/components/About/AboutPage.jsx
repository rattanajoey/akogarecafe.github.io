import React from "react";
import CafePageIntro from "../Site/CafePageIntro";
import { sections } from "../Site/CafeChrome";

export default function AboutPage() {
  return (
    <div className="cafe-width cafe-section-content">
      <CafePageIntro description="A home for film, Japanese culture, and independent projects.">
        About <span>Akogare Cafe</span>
      </CafePageIntro>

      <div className="cafe-info-index">
        <section className="cafe-info-row" aria-labelledby="cafe-about-name">
          <h2 id="cafe-about-name">The name</h2>
          <div className="cafe-info-prose">
            <p>
              Akogare Cafe (<span lang="ja">憧れカフェ</span>) brings together Japanese
              culture, technology, and personal projects. Akogare means “yearning”
              or “admiration” in Japanese. The name reflects an appreciation for
              Japanese aesthetics, gaming, and craftsmanship.
            </p>
          </div>
        </section>

        <section className="cafe-info-row" aria-labelledby="cafe-about-creator">
          <h2 id="cafe-about-creator">Meet the creator</h2>
          <div className="cafe-info-prose">
            <p>
              Hi, I’m Joey Rattana, a frontend product engineer. Outside engineering,
              I’m into Japanese culture, anime, gaming, music, collecting, filming,
              and content creation. Akogare Cafe brings those interests together.
            </p>
            <a href="/#/portfolio">Read about my engineering work <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="cafe-info-row" aria-labelledby="cafe-about-explore">
          <h2 id="cafe-about-explore">What you’ll find here</h2>
          <ul className="cafe-info-links">
            {sections.map(({ href, label, description }) => (
              <li key={href}>
                <a href={href}>
                  <span className="cafe-info-link-title">{label}</span>
                  <span className="cafe-info-link-description">{description}</span>
                  <span className="cafe-info-link-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="cafe-info-row" aria-labelledby="cafe-about-build">
          <h2 id="cafe-about-build">How it’s built</h2>
          <div className="cafe-info-prose">
            <p>
              The site uses React, Material UI, and Firebase. The Shogi practice board
              uses its own piece-movement rules to show where a piece can move and
              when it can promote.
            </p>
            <a href="/#/contact">Get in touch about a project or share feedback <span aria-hidden="true">→</span></a>
          </div>
        </section>
      </div>
    </div>
  );
}
