import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
const root = ReactDOM.createRoot(document.getElementById("root"));
function Color() {
  const [color, setColor] = useState("Black");
  console.log("render");
  useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);
  //in use state it has been coded that it will render same color 2 time then if u click it it will not render if in contiuation
  //so we use use use effect it only renders when the dependecy as here color is changed

  return (
    <>
      <div id="colorbutton">
        <button
          onClick={() => setColor("red")}
          style={{ backgroundColor: "red" }}
        >
          RED
        </button>
        <button
          onClick={() => setColor("green")}
          style={{ backgroundColor: "green" }}
        >
          GREEN
        </button>
        <button
          onClick={() => setColor("orange")}
          style={{ backgroundColor: "orange" }}
        >
          ORANGE
        </button>
        <button
          onClick={() => setColor("blue")}
          style={{ backgroundColor: "blue" }}
        >
          BLUE
        </button>
      </div>
    </>
  );
}
root.render(<Color />);
