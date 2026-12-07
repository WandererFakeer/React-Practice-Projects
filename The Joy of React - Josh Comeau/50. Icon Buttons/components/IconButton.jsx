import React from "react";

import styles from "./IconButton.module.css";

function IconButton({ icon, children }) {
  return (
    <button>
      <span className={styles["icon-wrapper"]}>{icon}</span>
      <span className={styles["children-wrapper"]}>{children}</span>
    </button>
  );
}

export default IconButton;
