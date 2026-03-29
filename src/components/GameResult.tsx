import React from 'react';
export default function GameResult({ onGameRestart }) {
  return (
    <>
      <p>You have won!!!!</p>
      <button onClick={onGameRestart}>Play Again</button>
    </>
  );
}
