import React from "react";

import { productDetails } from "../data";

import ShoppingCart from "./ShoppingCart.jsx";

function App() {
  const [products, setProducts] = React.useState(productDetails);

  return <ShoppingCart productDetails={productDetails} />;
}

export default App;
