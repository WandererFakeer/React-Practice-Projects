import { Star } from "react-feather";

import styles from "./GenerateStart.module.css";

import { range } from "../utils.js";

function GenerateStart({ numOfStar }) {
  const rangeArray = range(5);

  return (
    <div>
      {rangeArray.map((star, index) => {
        const className = `${numOfStar > star ? "star-rating-fill" : "star-rating-non-fill"}`;

        return <Star key={index} className={styles[className]} />;
      })}
    </div>
  );
}

export default GenerateStart;
