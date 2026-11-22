import styles from "./ProductInfoCard.module.css";

import Card from "./Card.jsx";
import VisuallyHidden from "./VisuallyHidden.jsx";

const productWrapper = {
  boxShadow: "var(--elevation-3)",
};

function ProductInfoCard({ product }) {
  const { imageSrc, imageAlt, title, price } = product;

  return (
    <Card style={productWrapper}>
      <img className={styles["card-image"]} src={imageSrc} alt={imageAlt} />

      <div className={styles.info}>
        <h2>{title}</h2>
        <p>
          <VisuallyHidden>Price: </VisuallyHidden> ${price}
        </p>
        <button className={styles["action-button"]}>Add to cart</button>
      </div>
    </Card>
  );
}

export default ProductInfoCard;
