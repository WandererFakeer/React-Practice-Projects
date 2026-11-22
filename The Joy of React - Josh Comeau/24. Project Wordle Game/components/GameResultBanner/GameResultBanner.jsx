import React from "react";

import styles from "./GameResultBanner.module.css";

import GAME_CHANCES from "../../constants.js";

import Banner from "../Banner/Banner.jsx";

function GameResultBanner({ guess, correct, numberOfGuesses }) {
  if (guess === correct && numberOfGuesses <= GAME_CHANCES) {
    return (
      <Banner>
        <p className={styles.win}>
          <strong>Congratulations! </strong>Got it in{" "}
          <strong>
            {numberOfGuesses} {numberOfGuesses === 1 ? "guess" : "guesses"}
          </strong>
          .
        </p>
      </Banner>
    );
  } else if (numberOfGuesses >= GAME_CHANCES) {
    return (
      <Banner>
        <p className={styles.lose}>
          Sorry, the correct answer is <strong>{correct}</strong>.
        </p>
      </Banner>
    );
  }
}

export default GameResultBanner;
