import React from "react";
import CafePageIntro from "../Site/CafePageIntro";
import MusicEffect from "../MusicEffect/MusicEffect";
import MusicShelf from "../MusicShelf/MusicShelf";

export default function MusicSection() {
  return (
    <div className="cafe-music-page">
      <MusicEffect />
      <div className="cafe-width cafe-section-content">
        <CafePageIntro description="A record shelf of favorite albums and soundtracks. Open any cover for the details.">
          Music <span>collection</span>
        </CafePageIntro>
        <MusicShelf />
      </div>
    </div>
  );
}
