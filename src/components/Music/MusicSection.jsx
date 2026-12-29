import React from "react";
import CafePageIntro from "../Site/CafePageIntro";
import MusicShelf from "../MusicShelf/MusicShelf";

export default function MusicSection() {
  return (
    <div className="cafe-width cafe-section-content">
      <CafePageIntro description="Open an album to see its cover, artist and a short note.">
        Music <span>collection</span>
      </CafePageIntro>
      <MusicShelf />
    </div>
  );
}
