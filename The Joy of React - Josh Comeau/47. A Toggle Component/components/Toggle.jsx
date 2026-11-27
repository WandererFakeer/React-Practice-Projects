import React from "react";

import styles from "./Toggle.module.css";

function Toggle({ label, className, ...delegated }) {
  const id = React.useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id}>{label}</label>
      <input
        className={className ? `${className} ${styles.toggle}` : styles.toggle}
        type="checkbox"
        id={id}
        {...delegated}
      />
    </div>
  );
}

export default Toggle;
