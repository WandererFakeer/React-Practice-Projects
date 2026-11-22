import React from "react";

import styles from "./Banner.module.css";

function Banner({ children }) {
  return <footer className={styles.banner}>{children}</footer>;
}

export default Banner;
