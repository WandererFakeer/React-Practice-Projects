import React from "react";

import styles from "./CartTable.module.css";

import CartItem from "./CartItem.jsx";

function CartTable({ cartItems }) {
  return (
    <table className={styles["products-details"]}>
      <thead>
        <tr>
          <th></th>
          <th>Title</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {cartItems.map((item) => {
          return <CartItem key={item.id} item={item} />;
        })}
      </tbody>
    </table>
  );
}

export default React.memo(CartTable);
