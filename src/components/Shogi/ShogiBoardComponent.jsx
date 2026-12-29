import React, { useState } from "react";
import { useMediaQuery } from "@mui/material";
import MomoComponent from "../Momo/MomoComponent";
import CustomTooltip from "../Tooltip/CustomTooltip";
import CafePageIntro from "../Site/CafePageIntro";
import {
  initialShogiPieces,
  pieceInfo,
} from "../constants/InitialShogiPieces";
import PromotionModal from "./PromotionModal";

import { getValidMoves } from "../PieceMechanics";
import { calculatePosition } from "../utils";
import { getPromotionForMove } from "./promotion";

const ShogiBoardComponent = () => {
  const showHoverInfo = useMediaQuery("(hover: hover) and (min-width: 600px)");
  const [pieces, setPieces] = useState(initialShogiPieces);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [inspectedSquare, setInspectedSquare] = useState(null);
  const [validMoves, setValidMoves] = useState(null);
  const [promotionModal, setPromotionModal] = useState({
    open: false,
    piece: null,
  });

  const handlePieceClick = (piece) => {
    // Find the current piece data from the pieces state to ensure we have the latest data
    const currentPiece = pieces.find((p) => p.id === piece.id) || piece;
    const moves = getValidMoves(currentPiece, pieces, currentPiece.playerTwo);
    setValidMoves(moves);

    if (selectedPiece?.id === currentPiece.id) {
      setSelectedPiece(null);
      setInspectedSquare(null);
      setValidMoves(null);
    } else {
      setSelectedPiece(currentPiece);
    }
  };

  const handleSquareClick = (position) => {
    if (selectedPiece) {
      // Get the current piece data from state to ensure we have the latest data
      const currentSelectedPiece =
        pieces.find((p) => p.id === selectedPiece.id) || selectedPiece;

      if (currentSelectedPiece.position === position) {
        setSelectedPiece(null);
        setInspectedSquare(null);
        setValidMoves(null);
      } else if (validMoves?.includes(position)) {
        // Remove the moving piece and any piece at the target position (capture)
        const newPieces = pieces.filter(
          (p) => p.id !== currentSelectedPiece.id && p.position !== position
        );

        const movedPiece = { ...currentSelectedPiece, position };

        // Check for promotion opportunity
        const promotion = getPromotionForMove(currentSelectedPiece, position);
        if (promotion) {
          setPromotionModal({
            open: true,
            piece: movedPiece,
            mandatory: promotion.mandatory,
          });
          newPieces.push(movedPiece);
          setPieces(newPieces);
          setSelectedPiece(null);
          setInspectedSquare(null);
          setValidMoves(null);
          return;
        }

        newPieces.push(movedPiece);
        setPieces(newPieces);
        setSelectedPiece(null);
        setInspectedSquare(null);
        setValidMoves(null);
      }
    }
  };

  const resetBoard = () => {
    setPieces(initialShogiPieces);
    setSelectedPiece(null);
    setInspectedSquare(null);
    setValidMoves(null);
    setPromotionModal({ open: false, piece: null });
  };

  const handlePromotion = (pieceId, promotedName, promotedImage) => {
    setPieces((currentPieces) => {
      const newPieces = currentPieces.map((piece) =>
        piece.id === pieceId
          ? { ...piece, name: promotedName, image: promotedImage }
          : piece
      );
      return newPieces;
    });
    // Clear the promotion modal state to prevent handlePromotionModalClose from running
    setPromotionModal({ open: false, piece: null });
    setSelectedPiece(null);
    setInspectedSquare(null);
    setValidMoves(null);
  };

  const handlePromotionModalClose = () => {
    setPromotionModal({ open: false, piece: null });
    setSelectedPiece(null);
    setInspectedSquare(null);
    setValidMoves(null);
  };

  const selectedInfo = pieceInfo[selectedPiece?.name];

  return (
    <div className="cafe-width cafe-section-content">
      <CafePageIntro description="Practice how the pieces move and promote on an interactive Shogi board.">
        Shogi <span className="cafe-shogi-japanese" lang="ja">将棋</span>
      </CafePageIntro>

      <div className="cafe-shogi-layout">
        <section className="cafe-board-section" aria-labelledby="cafe-board-title">
          <div className="cafe-board-heading">
            <h2 id="cafe-board-title">Practice board</h2>
            <button className="cafe-action" type="button" onClick={resetBoard} aria-label="Reset Shogi board">Reset board</button>
          </div>
          <div className="cafe-shogi-frame" style={{ backgroundImage: "url(/pieces/wood_texture.jpg)" }}>
            <div className="cafe-shogi-grid">
              {pieces.map((piece) => {
                const { left, top } = calculatePosition(piece.position);
                const info = pieceInfo[piece.name];
                const player = piece.playerTwo ? "P2" : "P1";
                const isInspecting = showHoverInfo && inspectedSquare === piece.position && !promotionModal.open;
                return (
                  <CustomTooltip
                    key={piece.id}
                    player={player}
                    open={isInspecting}
                    onClose={() => setInspectedSquare(null)}
                    title={isInspecting && <MomoComponent text={info?.englishName || piece.name} secondLine={info?.description} player={player} />}
                    describeChild
                    disableInteractive
                    disableHoverListener
                    disableFocusListener
                    disableTouchListener
                  >
                    <button
                      className="cafe-shogi-piece"
                      type="button"
                      aria-label={`${piece.playerTwo ? "Player two" : "Player one"} ${info?.englishName || piece.name} at ${piece.position}`}
                      aria-pressed={selectedPiece?.id === piece.id}
                      style={{
                        left: `${left / 450 * 100}%`,
                        top: `${top / 450 * 100}%`,
                        transform: piece.playerTwo ? "rotate(180deg)" : undefined,
                      }}
                      onClick={() => validMoves?.includes(piece.position)
                        ? handleSquareClick(piece.position)
                        : handlePieceClick(piece)}
                      onFocus={() => setInspectedSquare(piece.position)}
                      onBlur={() => setInspectedSquare(null)}
                      onMouseEnter={() => setInspectedSquare(piece.position)}
                      onMouseLeave={() => setInspectedSquare(null)}
                    >
                      <img src={piece.image} alt="" />
                    </button>
                  </CustomTooltip>
                );
              })}
              {Array.from({ length: 81 }, (_, index) => {
                const rowIndex = Math.floor(index / 9);
                const colIndex = index % 9;
                const position = `${String.fromCharCode(65 + colIndex)}${9 - rowIndex}`;
                const isMove = validMoves?.includes(position);
                return (
                  <button
                    className="cafe-shogi-square"
                    key={position}
                    type="button"
                    aria-label={`Move to ${position}`}
                    disabled={!isMove}
                    aria-hidden={!isMove}
                    style={{ left: `${colIndex / 9 * 100}%`, top: `${rowIndex / 9 * 100}%` }}
                    onClick={() => handleSquareClick(position)}
                  />
                );
              })}
            </div>
          </div>
          <div className="cafe-piece-note" role="status">
            {selectedInfo ? (
              showHoverInfo ? (
                <><strong>{selectedInfo.englishName}</strong><p>{selectedInfo.description}</p></>
              ) : (
                <MomoComponent
                  text={selectedInfo.englishName}
                  secondLine={selectedInfo.description}
                  player={selectedPiece.playerTwo ? "P2" : "P1"}
                />
              )
            ) : (
              <p>Select any piece to see its moves, then choose a highlighted square.</p>
            )}
          </div>
        </section>

        <aside className="cafe-shogi-notes" aria-label="Shogi reading">
          <section>
            <h2>How to practice</h2>
            <p>Move either side and try captures or promotions. The board demonstrates piece movement without enforcing turns or check. The guide also covers captured-piece drops.</p>
            <a href="/guides/shogi/">Read the practice guide <span aria-hidden="true">→</span></a>
          </section>
          <section className="cafe-shogi-reading">
            <h2>March Comes in Like a Lion</h2>
            <div>
              <img src="/manga/march_comes_like_a_lion_1.jpg" alt="March Comes in Like a Lion, volume 1 cover" width="120" height="160" loading="lazy" />
              <div>
                <p>The manga follows Rei Kiriyama, a young professional Shogi player, through competition, loneliness and the friendship he finds away from the board.</p>
                <a href="https://amzn.to/3VNpLpF" target="_blank" rel="noopener noreferrer">View volume 1 <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <PromotionModal
        open={promotionModal.open}
        onClose={handlePromotionModalClose}
        onPromote={handlePromotion}
        piece={promotionModal.piece}
        mandatory={promotionModal.mandatory}
      />
    </div>
  );
};

export default ShogiBoardComponent;
