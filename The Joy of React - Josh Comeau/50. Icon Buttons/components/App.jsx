import React from "react";
import { Award, Camera, Frown, Slash, XCircle } from "react-feather";

import IconButton from "./IconButton.jsx";

function App() {
  return (
    <>
      <IconButton icon={<Award />}>Win Award</IconButton>
      <IconButton icon={<Camera />}>Take Photo</IconButton>
      <IconButton icon={<Frown />}>Rate Our Product</IconButton>
      <IconButton icon={<XCircle />}>Dismiss</IconButton>
      <IconButton icon={<Slash />}>Not Allowed</IconButton>
    </>
  );
}

export default App;
