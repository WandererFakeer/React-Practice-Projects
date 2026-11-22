import React from "react";

import styles from "./Game.module.css";

import WORDS from "../../data.js";
import { getRandomElement } from "../../utils.js";
import GAME_CHANCES from "../../constants.js";

import GameBoard from "../GameBoard/GameBoard.jsx";

import Input from "../Input/Input.jsx";

import GameResultBanner from "../GameResultBanner/GameResultBanner.jsx";

const correct = getRandomElement(WORDS);
console.log(`Correct Answer: ${correct}`);

function Game() {
  const [guess, setGuess] = React.useState("");
  const [guesses, setGuesses] = React.useState([]);

  const [isGameEnded, setIsGameEnded] = React.useState(false);

  function handleGuess(guessWord) {
    const correctGuesses = [...guesses, guessWord];

    setGuess(guessWord);
    setGuesses(correctGuesses);

    if (correct === guessWord || correctGuesses.length > GAME_CHANCES) {
      setIsGameEnded(true);
    }
  }

  return (
    <main className={styles["game-area"]}>
      <GameBoard guesses={guesses} correct={correct} />
      <Input handleGuess={handleGuess} isGameEnded={isGameEnded}>
        Enter guess:{" "}
      </Input>
      <GameResultBanner
        guess={guess}
        correct={correct}
        numberOfGuesses={guesses.length}
      />
    </main>
  );
}

export default Game;
