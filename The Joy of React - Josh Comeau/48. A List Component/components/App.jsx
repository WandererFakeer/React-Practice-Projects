import React from "react";

import List from "./List.jsx";

function App() {
  return (
    <>
      <List>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </List>

      <List listType="ol">
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </List>
    </>
  );
}

export default App;
