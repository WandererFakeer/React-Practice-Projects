import styles from "./ProductDetails.module.css";

import PhotoComponent from "./PhotoComponent.jsx";

import GenerateStart from "./GenerateStart.jsx";

function ProductDetails({ item }) {
  const { photos, title, rating, description } = item;
  return (
    <article>
      <PhotoComponent photoArray={photos} />

      <section
        className={styles["products-text-data"]}
        aria-labelledby="product-data"
      >
        <h1 id="product-data">{title}</h1>
        <GenerateStart numOfStar={rating} />
        <p className={styles.description}>{description}</p>
      </section>
    </article>
  );
}

export default ProductDetails;
