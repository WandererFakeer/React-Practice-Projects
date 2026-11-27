import React from "react";

import Toggle from "./Toggle.jsx";

function App() {
  const [enabledWifi, setEnabledWifi] = React.useState(true);
  const [isLowPower, setIsLowPower] = React.useState(false);

  return (
    <form>
      <Toggle
        label="Enable Wi-Fi"
        checked={enabledWifi}
        onChange={(event) => setEnabledWifi(event.target.checked)}
      />

      <Toggle
        label="Low Power Mode"
        className="green-toggle"
        checked={isLowPower}
        onChange={(event) => setIsLowPower(event.target.checked)}
      />
    </form>
  );
}

export default App;
