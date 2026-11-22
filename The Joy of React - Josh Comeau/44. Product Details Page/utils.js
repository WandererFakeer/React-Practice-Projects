function range(start, end, step = 1) {
  const rangeArray = [];

  if (typeof end === "undefined") {
    end = start;
    start = 0;
  }

  for (let i = start; i < end; i += step) {
    rangeArray.push(i);
  }

  return rangeArray;
}

export { range };
