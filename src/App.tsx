import React, { useState } from 'react';
import Header from './components/Header';
import Gameboard from './components/Gameboard';
import GameResult from './components/GameResult';

export default function App() {
  const [isGameWon, setisGameWon] = useState(false);
  const [restartCounter, setrestartCounter] = useState(0);

  const restartGameHandler = () => {
    setisGameWon(false);
    setrestartCounter((prev) => prev + 1);
  };

  return (
    <div>
      <Header />
      <Gameboard key={restartCounter} onGameEnd={setisGameWon} />
      {isGameWon && <GameResult onGameRestart={restartGameHandler} />}
    </div>
  );
}
