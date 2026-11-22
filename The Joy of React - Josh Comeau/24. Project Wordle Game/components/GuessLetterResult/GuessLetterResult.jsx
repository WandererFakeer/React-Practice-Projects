import React from "react";

import styles from "./GuessLetterResult.module.css";

import evaluationStatus from "../../evaluationStatus.js";

function GuessLetterResult({ correct, guess, index }) {
  const lettersStatus = evaluationStatus(guess, correct);

  const className = lettersStatus[index].status;

  const letter = guess[index];

  return <p className={`${styles.letter} ${styles[className]}`}>{letter}</p>;
}

export default GuessLetterResult;
