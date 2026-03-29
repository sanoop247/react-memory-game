import React, { useState } from 'react';
import '../styles/card.css';

function Card({ value, isFlipped, isMatched, isMismatched, onClick }) {
  return (
    <>
      <div
        className={`card ${isMatched ? 'matched-card' : ''} ${
          isMismatched ? 'mismatched-card' : ''
        }`}
        onClick={onClick}
      >
        {isFlipped ? value : 'Card'}
      </div>
    </>
  );
}

export default Card;
