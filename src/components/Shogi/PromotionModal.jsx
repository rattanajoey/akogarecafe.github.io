import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import { promotionRules, pieceInfo } from "../constants/InitialShogiPieces";

export default function PromotionModal({ open, onClose, onPromote, piece, mandatory = false }) {
  if (!piece) return null;

  const rule = promotionRules[piece.name];
  if (!rule) return null;

  const forms = [
    { label: "Current piece", name: piece.name, image: piece.image },
    { label: "Promoted piece", name: rule.promotedName, image: rule.promotedImage },
  ];

  return (
    <Dialog
      aria-labelledby="promotion-title"
      open={open}
      onClose={mandatory ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{ paper: { className: "cafe-dialog" } }}
    >
      <DialogTitle id="promotion-title" className="cafe-dialog-title">
        {mandatory ? "Mandatory Promotion" : "Promotion Opportunity"}
      </DialogTitle>
      <DialogContent className="cafe-promotion-content">
        <p>{mandatory ? "This piece must promote to move again from this square." : "Promote this piece or keep its current form."}</p>
        <div className="cafe-piece-comparison">
          {forms.map(({ label, name, image }) => (
            <div key={label}>
              <h3>{label}</h3>
              <img src={image} alt="" width="52" height="52" />
              <strong>{pieceInfo[name]?.englishName || name}</strong>
              <p>{pieceInfo[name]?.description}</p>
            </div>
          ))}
        </div>
      </DialogContent>
      <DialogActions className="cafe-promotion-actions" disableSpacing>
        {!mandatory && <button className="cafe-action" type="button" onClick={onClose}>Keep Original</button>}
        <button className="cafe-action cafe-action-primary" type="button" onClick={() => onPromote(piece.id, rule.promotedName, rule.promotedImage)}>
          Promote piece
        </button>
      </DialogActions>
    </Dialog>
  );
}
