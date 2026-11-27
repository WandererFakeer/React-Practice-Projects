import React from "react";

import Slider from "./Slider.jsx";

function App() {
  const [volume, setVolume] = React.useState(50);

  return (
    <form>
      <Slider
        label="Volume"
        min={0}
        max={100}
        value={volume}
        onChange={(event) => setVolume(event.target.value)}
      />
    </form>
  );
}

export default App;
