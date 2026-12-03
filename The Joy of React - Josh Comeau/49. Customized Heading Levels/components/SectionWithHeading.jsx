import React from "react";

function SectionWithHeading({ HeadingTag, title, children }) {
  if (
    HeadingTag !== "h1" &&
    HeadingTag !== "h2" &&
    HeadingTag !== "h3" &&
    HeadingTag !== "h4" &&
    HeadingTag !== "h5" &&
    HeadingTag !== "h6"
  ) {
    throw new Error(`${HeadingTag} is not a heading tag`);
  }

  return (
    <section>
      <HeadingTag>{title}</HeadingTag>
      {children}
    </section>
  );
}

export default SectionWithHeading;
