import styles from "./GameBoard.module.css";

import { range } from "../../utils.js";

import GAME_CHANCES from "../../constants.js";

import GuessLetterResult from "../GuessLetterResult/GuessLetterResult.jsx";

function GameBoard({ guesses, correct }) {
  const rowArray = range(GAME_CHANCES);

  const columnsArray = range(5);

  return (
    <article className={styles["grid-board"]}>
      {rowArray.map((_, rowIndex) => {
        return (
          <ol key={rowIndex} className={styles.row}>
            {columnsArray.map((_, columnIndex) => {
              const guess = guesses[rowIndex];

              return (
                <li key={columnIndex} className={styles.column}>
                  {guess && (
                    <GuessLetterResult
                      correct={correct}
                      guess={guess}
                      index={columnIndex}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        );
      })}
    </article>
  );
}

export default GameBoard;
