import React from "react";

import CartTable from "./CartTable.jsx";

function ShoppingCart({ productDetails }) {
  const [postalCode, setPostalCode] = React.useState("");

  const inStockProducts = React.useMemo(() => {
    return productDetails.filter((item) => item.inStock);
  }, [productDetails]);

  const outOfStockProducts = React.useMemo(() => {
    return productDetails.filter((item) => !item.inStock);
  }, [productDetails]);

  return (
    <article>
      <h1>Shopping cart</h1>

      <form>
        <label htmlFor="postal-code">
          Enter Postal / ZIP code for shipping estimate:
        </label>
        <input
          id="postal-code"
          type="text"
          value={postalCode}
          onChange={(event) => setPostalCode(event.target.value)}
        />
      </form>

      <CartTable cartItems={inStockProducts} />
      <button className="action-button">Continue checkout</button>

      <h2>Sold out</h2>
      <CartTable cartItems={outOfStockProducts} />
    </article>
  );
}

export default ShoppingCart;
