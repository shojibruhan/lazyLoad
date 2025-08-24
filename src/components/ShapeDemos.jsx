import React from "react";
import { Box, Circle, Heart, Hexagon, Square, Triangle } from "react-feather";

const ShapeDemos = () => {
  return (
    <>
      <h1>Shape Demo</h1>
      <div>
        <Square color="indigo" size={128} />
        <Triangle color="indigo" size={128} />
        <Circle color="indigo" size={128} />
        <Box color="indigo" size={128} />
        <Heart color="indigo" size={128} />
        <Hexagon color="indigo" size={128} />
      </div>
    </>
  );
};

export default ShapeDemos;
