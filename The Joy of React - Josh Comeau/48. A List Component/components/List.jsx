import React from "react";

import styles from "./List.module.css";

function List({ listType = "ul", className = "", children, ...delegated }) {
  if (listType !== "ul" && listType !== "ol") {
    return;
  }

  const Tag = listType === "ul" ? "ul" : "ol";

  const listClassName = `${className} ${styles.wrapper}`;

  return (
    <Tag {...delegated} className={listClassName}>
      {children}
    </Tag>
  );
}

export default List;
