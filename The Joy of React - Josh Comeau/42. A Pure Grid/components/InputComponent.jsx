import styles from "./InputComponent.module.css";

function InputComponent({ id, state, setState, children }) {
  return (
    <div>
      <label htmlFor={id} className={styles["input-label"]}>
        {children}
      </label>
      <input
        id={id}
        type="range"
        min={5}
        max={40}
        value={state}
        onChange={(event) => setState(event.target.value)}
      />
    </div>
  );
}

export default InputComponent;
