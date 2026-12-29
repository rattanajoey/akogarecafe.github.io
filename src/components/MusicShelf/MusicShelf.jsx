import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import { artists } from "../constants/MusicInfo";

export default function MusicShelf() {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const closeAlbum = () => setSelectedAlbum(null);

  return (
    <>
      <ul className="cafe-record-grid" aria-label="Albums">
        {artists.map((album) => (
          <li key={`${album.title}-${album.name}`}>
            <button
              className="cafe-record"
              type="button"
              aria-label={`${album.title} by ${album.name}`}
              aria-haspopup="dialog"
              onClick={() => setSelectedAlbum(album)}
            >
              <img src={album.albumCover} alt="" width="360" height="360" loading="lazy" />
              <span className="cafe-record-title">{album.title}</span>
              <span className="cafe-record-artist">{album.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog
        open={Boolean(selectedAlbum)}
        onClose={closeAlbum}
        aria-labelledby="album-title"
        maxWidth="xs"
        fullWidth
        slotProps={{ paper: { className: "cafe-dialog" } }}
      >
        {selectedAlbum && (
          <>
            <DialogTitle id="album-title" className="cafe-dialog-title cafe-album-title">
              {selectedAlbum.title}
            </DialogTitle>
            <button className="cafe-dialog-close" type="button" aria-label="Close album details" onClick={closeAlbum}>×</button>
            <DialogContent className="cafe-album-content">
              <img src={selectedAlbum.albumCover} alt={`${selectedAlbum.title} album cover`} width="360" height="360" />
              <p className="cafe-record-artist">{selectedAlbum.name} · {selectedAlbum.year}</p>
              <p>{selectedAlbum.description}</p>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
