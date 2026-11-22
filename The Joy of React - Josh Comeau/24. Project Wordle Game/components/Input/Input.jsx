import React from "react";

import styles from "./Input.module.css";

function Input({ handleGuess, isGameEnded, children }) {
  const [inputLetter, setInputLetter] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (inputLetter.includes(" ")) {
      alert("Space as a letter is not accepted");
      return;
    }

    if (inputLetter.length !== 5) {
      alert("The minimum and maximum permissible letter is : 5");
      return;
    }

    handleGuess(inputLetter);

    setInputLetter("");
  }

  return (
    <form className={styles["input-wrapper"]} onSubmit={handleSubmit}>
      <label htmlFor="word">{children}</label>
      <input
        id="word"
        type="text"
        required={true}
        minLength={5}
        maxLength={5}
        disabled={isGameEnded}
        value={inputLetter}
        onChange={(event) => setInputLetter(event.target.value.toUpperCase())}
      />
    </form>
  );
}

export default Input;
