import range from "../utils.js";

function Grid({ numRows, numCols }) {
  const rowArray = range(numRows);

  const columnArray = range(numCols);
  
  return (
    <div className="container">
      {rowArray.map((_, outerIndex) => {
        return (
          <div key={outerIndex} className="row">
            {columnArray.map((_, innerIndex) => {
              return <div key={innerIndex} className="column"></div>;
            })}
          </div>
        );
      })}
    </div>
  );
}

export default Grid;
