import React from "react";

import styles from "./Slider.module.css";

function Slider({ label, ...delegated }) {
  const id = React.useId();

  return (
    <>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input className={styles.slider} type="range" id={id} {...delegated} />
    </>
  );
}

export default Slider;
