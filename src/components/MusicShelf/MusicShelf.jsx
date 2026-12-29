import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle, Grow, useMediaQuery } from "@mui/material";
import { artists } from "../constants/MusicInfo";

export default function MusicShelf() {
  const [album, setAlbum] = useState(null);
  const [open, setOpen] = useState(false);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const openAlbum = (nextAlbum) => {
    setAlbum(nextAlbum);
    setOpen(true);
  };
  const closeAlbum = () => setOpen(false);

  return (
    <>
      <ul className="cafe-record-grid" aria-label="Albums">
        {artists.map((record) => (
          <li key={record.albumCover}>
            <button
              className="cafe-record"
              type="button"
              aria-label={`${record.title} by ${record.name}`}
              aria-haspopup="dialog"
              onClick={() => openAlbum(record)}
            >
              <span className="cafe-record-cover">
                <img src={record.albumCover} alt="" width="360" height="360" loading="lazy" />
              </span>
              <span className="cafe-record-title">{record.shelfTitle || record.title}</span>
              <span className="cafe-record-artist">{record.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog
        open={open}
        onClose={closeAlbum}
        aria-labelledby="album-title"
        aria-describedby="album-note"
        maxWidth={false}
        fullWidth
        slots={{ transition: Grow }}
        transitionDuration={reduceMotion ? 0 : undefined}
        slotProps={{ paper: { className: "cafe-record-dialog" } }}
      >
        {album && (
          <>
            <button className="cafe-record-close" type="button" aria-label="Close album details" onClick={closeAlbum} autoFocus>×</button>
            <DialogContent className="cafe-record-detail">
              <img src={album.albumCover} alt={`${album.title} cover artwork`} width="640" height="640" />
              <div className="cafe-record-copy">
                <DialogTitle id="album-title" className="cafe-record-dialog-title">{album.title}</DialogTitle>
                <p className="cafe-record-credit">{album.name} <span aria-hidden="true">·</span> {album.year}</p>
                <p id="album-note">{album.description}</p>
                <a href={album.moreInfoLink} target="_blank" rel="noopener noreferrer">
                  {album.linkLabel || "Visit the artist’s site"} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
