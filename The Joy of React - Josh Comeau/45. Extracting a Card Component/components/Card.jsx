import styles from "./Card.module.css";

function Card({ style, children }) {
  return (
    <article className={styles["card-wrapper"]} style={style}>
      {children}
    </article>
  );
}

export default Card;
