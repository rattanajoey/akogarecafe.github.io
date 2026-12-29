import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMediaQuery } from "@mui/material";
import CafeIntro from "./CafeIntro";

const youtube = "https://www.youtube.com/c/akogarecafe";
const twitch = "https://www.twitch.tv/akogarecafe";
const thumbnail = (id, size) => `https://i3.ytimg.com/vi/${id}/${size}default.jpg`;

function CafeVideos() {
  const [shortsOnly, setShortsOnly] = useState(false);
  const [playing, setPlaying] = useState(null);
  const { data: videos = [], isPending } = useQuery({
    queryKey: ["youtube-uploads"],
    queryFn: async ({ signal }) => {
      const { fetchChannelVideos } = await import("../../utils/youtube");
      return fetchChannelVideos({
        apiKey: process.env.REACT_APP_YOUTUBE_API_KEY,
        channelId: "UCP77ij2ue_xEz2f5TmH0Rbw",
        signal,
      });
    },
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
  const playlist = shortsOnly ? videos.filter(video => video.duration > 0 && video.duration <= 180) : videos;
  const featured = playlist.find(video => video.id === playing) || playlist[0];

  if (!videos.length) {
    return <p className="cafe-media-note" role={isPending ? "status" : undefined}>
      {isPending ? "Loading recent videos…" : "Visit the YouTube channel for recent uploads."}
    </p>;
  }

  return (
    <>
      <div className="cafe-choices" role="group" aria-label="Video length">
        <button type="button" aria-pressed={!shortsOnly} onClick={() => setShortsOnly(false)}>All videos</button>
        <button type="button" aria-pressed={shortsOnly} onClick={() => setShortsOnly(true)}>Short videos</button>
      </div>
      {featured ? (
        <div className="cafe-video-grid">
          <div className="cafe-video-player">
            {playing === featured.id ? (
              <iframe
                key={featured.id}
                title={featured.title}
                src={`https://www.youtube.com/embed/${featured.id}?autoplay=1&rel=0`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button className="cafe-video-cover" type="button" onClick={() => setPlaying(featured.id)}>
                <img src={thumbnail(featured.id, "hq")} alt="" loading="lazy" />
                <span><span aria-hidden="true">▶ </span>Play {featured.title}</span>
              </button>
            )}
          </div>
          <ul className="cafe-playlist" aria-label="Recent uploads">
            {playlist.map(video => (
              <li key={video.id}>
                <button type="button" aria-pressed={video.id === playing} onClick={() => setPlaying(video.id)}>
                  <img src={thumbnail(video.id, "mq")} width="80" height="45" alt="" loading="lazy" />
                  <span>{video.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : <p className="cafe-media-note">No short videos in the latest uploads.</p>}
    </>
  );
}

function WatchCafe() {
  const canEmbedTwitch = useMediaQuery("(min-width: 600px)");
  const [source, setSource] = useState("youtube");
  const [showStream, setShowStream] = useState(false);

  const chooseSource = (nextSource) => {
    setSource(nextSource);
    setShowStream(false);
  };

  return (
    <section className="cafe-width cafe-watch" aria-labelledby="cafe-watch-title">
      <header>
        <h2 id="cafe-watch-title">Watch Akogare Cafe</h2>
        <a href={source === "youtube" ? youtube : twitch}>
          {source === "youtube" ? "YouTube channel" : "Twitch channel"} <span aria-hidden="true">↗</span>
        </a>
      </header>
      <div className="cafe-choices" role="group" aria-label="Video source">
        <button type="button" aria-pressed={source === "youtube"} onClick={() => chooseSource("youtube")}>YouTube</button>
        <button type="button" aria-pressed={source === "twitch"} onClick={() => chooseSource("twitch")}>Twitch</button>
      </div>
      {source === "youtube" ? <CafeVideos /> : (
        canEmbedTwitch ? (
          showStream ? (
            <div className="cafe-video-player cafe-stream">
              <iframe
                title="Akogare Cafe on Twitch"
                src={`https://player.twitch.tv/?channel=akogarecafe&parent=${window.location.hostname}&muted=true`}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          ) : <button className="cafe-stream-button" type="button" onClick={() => setShowStream(true)}>Load Twitch player</button>
        ) : <p className="cafe-media-note">Open the Twitch channel to watch the stream.</p>
      )}
    </section>
  );
}

export default function Home() {
  return <>
    <CafeIntro />
    <WatchCafe />
  </>;
}
