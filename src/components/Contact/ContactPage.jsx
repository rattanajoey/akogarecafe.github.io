import React from "react";
import CafePageIntro from "../Site/CafePageIntro";
import { socialLinks } from "../Site/CafeChrome";

const contactGroups = [
  {
    id: "contact-message",
    title: "Send a message",
    links: [
      [socialLinks.instagram, "Direct messages and behind-the-scenes posts"],
      [socialLinks.x, "Direct messages and updates"],
    ],
  },
  {
    id: "contact-follow",
    title: "Follow Akogare Cafe",
    links: [
      [socialLinks.youtube, "Latest videos"],
      [socialLinks.twitch, "Live streams and gaming"],
      [socialLinks.github, "Code and projects"],
    ],
  },
];

export default function ContactPage() {
  return (
    <div className="cafe-width cafe-section-content">
      <CafePageIntro description="Have a project idea, feedback, or just want to say hello? Send me a message on Instagram or X.">
        Get in <span>touch</span>
      </CafePageIntro>

      <div className="cafe-info-index">
        {contactGroups.map(({ id, title, links }) => (
          <section className="cafe-info-row" key={id} aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            <ul className="cafe-info-links">
              {links.map(([[label, href], description]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <span className="cafe-info-link-title">{label}</span>
                    <span className="cafe-info-link-description">{description}</span>
                    <span className="cafe-info-link-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
