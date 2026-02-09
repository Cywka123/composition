import React from 'react';
import PropTypes from 'prop-types';
import styles from './Game.module.css';

const GameLayout = ({ information, field, onRestart }) => {
  return (
    <div className={styles.game}>
      <h1 className={styles.title}>Крестики-Нолики</h1>
      {information}
      {field}
      <button
        className={styles.restartButton}
        onClick={onRestart}
      >
        Начать заново
      </button>
    </div>
  );
};

GameLayout.propTypes = {
  information: PropTypes.node.isRequired,
  field: PropTypes.node.isRequired,
  onRestart: PropTypes.func.isRequired,
};

export default GameLayout;