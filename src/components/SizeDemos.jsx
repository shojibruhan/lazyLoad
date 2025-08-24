import React from "react";
import { Circle } from "react-feather";

const SizeDemos = () => {
  const sizeMap = ["16", "32", "48", "64", "96", "128", "144"];
  return (
    <>
      <h1>Size Demo</h1>
      <div>
        {sizeMap.map((size, index) => (
          <Circle key={index} size={size} color="teal" fill="teal" />
        ))}
      </div>
    </>
  );
};

export default SizeDemos;
