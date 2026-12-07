import React from "react";

import styles from "./IconButton.module.css";

function IconButton({ icon, children }) {
  if (typeof icon.props?.size !== "undefined" && icon.props?.size !== 24) {
    throw new Error("Icon size must be 24px");
  }

  return (
    <button>
      <span className={styles["icon-wrapper"]}>{icon}</span>
      <span className={styles["children-wrapper"]}>{children}</span>
    </button>
  );
}

export default IconButton;
