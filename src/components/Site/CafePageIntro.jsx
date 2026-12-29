import React from "react";

export default function CafePageIntro({ children, description }) {
  return (
    <header className="cafe-page-intro">
      <h1>{children}</h1>
      <p>{description}</p>
    </header>
  );
}
