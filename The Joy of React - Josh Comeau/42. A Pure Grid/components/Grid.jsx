import React from "react";

import { range } from "../utils";

import styles from "./Grid.module.css";

function Grid({ rows, columns }) {
  const rowArray = range(rows);
  const columnArray = range(columns);

  return (
    <div className={styles["grid-container"]}>
      {rowArray.map((_, rowIndex) => {
        return (
          <div key={rowIndex} className={styles.row}>
            {columnArray.map((_, columnIndex) => {
              return <div key={columnIndex} className={styles.column}></div>;
            })}
          </div>
        );
      })}
    </div>
  );
}

const MemoizedGrid = React.memo(Grid);

export default MemoizedGrid;
