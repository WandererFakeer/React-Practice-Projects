function CartItem({ item }) {
  const { imageSrc, imageAlt, title, price } = item;
  return (
    <tr>
      <td>
        <img className="product-image" src={imageSrc} alt={imageAlt} />
      </td>
      <td>{title}</td>
      <td>${price}</td>
    </tr>
  );
}

export default CartItem;
