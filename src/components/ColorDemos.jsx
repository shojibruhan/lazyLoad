import React from "react";
import { Circle } from "react-feather";

const ColorDemos = () => {
  const colorMap = ["#A63578", "teal", "#000000", "orange", "red", "green"];
  return (
    <>
      <h1>Color Demo</h1>
      <div>
        {colorMap.map((color, index) => (
          <Circle key={index} size={128} color={color} fill={color} />
        ))}
      </div>
    </>
  );
};

export default ColorDemos;
