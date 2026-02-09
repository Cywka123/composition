import React, { useState } from 'react';
import PropTypes from 'prop-types';
import GameLayout from './GameLayout';
import Information from '../Information/Information';
import Field from '../Field/Field';

const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Горизонтальные линии
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Вертикальные линии
  [0, 4, 8], [2, 4, 6], // Диагональные линии
];

const Game = () => {
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(Array(9).fill(''));

  const checkWinner = (currentField) => {
    for (const pattern of WIN_PATTERNS) {
      const [a, b, c] = pattern;
      if (
        currentField[a] &&
        currentField[a] === currentField[b] &&
        currentField[a] === currentField[c]
      ) {
        return currentField[a];
      }
    }
    return null;
  };

  const checkDraw = (currentField) => {
    return currentField.every(cell => cell !== '') && !checkWinner(currentField);
  };

  const handleCellClick = (index) => {
    if (field[index] !== '' || isGameEnded) {
      return;
    }

    const newField = [...field];
    newField[index] = currentPlayer;
    setField(newField);

    const winner = checkWinner(newField);
    if (winner) {
      setIsGameEnded(true);
      setIsDraw(false);
    } else if (checkDraw(newField)) {
      setIsDraw(true);
      setIsGameEnded(true);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const handleRestart = () => {
    setCurrentPlayer('X');
    setIsGameEnded(false);
    setIsDraw(false);
    setField(Array(9).fill(''));
  };

  return (
    <GameLayout
      information={<Information
        currentPlayer={currentPlayer}
        isGameEnded={isGameEnded}
        isDraw={isDraw}
      />}
      field={<Field
        field={field}
        onCellClick={handleCellClick}
      />}
      onRestart={handleRestart}
    />
  );
};

Game.propTypes = {};

export default Game;