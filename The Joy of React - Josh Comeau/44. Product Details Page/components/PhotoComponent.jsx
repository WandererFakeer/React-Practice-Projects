import React from "react";

import styles from "./PhotoComponent.module.css";

import VisuallyHidden from "./VisuallyHidden.jsx";

function PhotoComponent({ photoArray }) {
  const [spotlightImage, setSpotlightImage] = React.useState(photoArray[0]);

  return (
    <div className={styles["photo-album"]}>
      <img className={styles["spotlight-image"]} src={spotlightImage} alt="" />

      <div className={styles["images-wrapper"]}>
        {photoArray.map((photo, index) => {
          const className = `product-image ${spotlightImage === photo ? "selected-image" : "not-selected-image"}`;

          return (
            <button
              key={Math.random()}
              className={styles["product-image-button"]}
              onClick={(event) => setSpotlightImage(event.target.src)}
            >
              <VisuallyHidden>Toggle Image Number: {index + 1}</VisuallyHidden>
              <img className={className} src={photo} alt="" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default PhotoComponent;
