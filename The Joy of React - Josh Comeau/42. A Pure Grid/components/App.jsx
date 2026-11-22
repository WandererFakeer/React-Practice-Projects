import React from "react";

import useMousePosition from "../hooks/useMousePosition.jsx";

import InputComponent from "./InputComponent.jsx";

import MemoizedGrid from "./Grid.jsx";

function App() {
  const mousePosition = useMousePosition();

  const [rows, setRows] = React.useState(7);

  const [columns, setColumns] = React.useState(8);

  const inputId = React.useId();

  const rowId = `${inputId}-row`;
  const columnId = `${inputId}-column`;

  return (
    <article>
      <header>
        <form>
          <InputComponent id={rowId} state={rows} setState={setRows}>
            Rows:
          </InputComponent>

          <p>
            {mousePosition.x} / {mousePosition.y}
          </p>

          <InputComponent id={columnId} state={columns} setState={setColumns}>
            Columns:
          </InputComponent>
        </form>
      </header>

      <MemoizedGrid rows={rows} columns={columns} />
    </article>
  );
}

export default App;
