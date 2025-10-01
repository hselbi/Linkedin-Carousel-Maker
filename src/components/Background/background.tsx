import type { Backgrounds, IColor } from "../../lib/types";
import ReactDOMServer from "react-dom/server";
import { Dots, Circles, Triangle, Blobs, Waves, Grid, Hexagons, Stars } from "./backgroundPatterns";

const backgrounds = {
  dots: Dots,
  circle: Circles,
  triangle: Triangle,
  blobs: Blobs,
  waves: Waves,
  grid: Grid,
  hexagons: Hexagons,
  stars: Stars,
};

export const getBgSVG = (background: Backgrounds, color: IColor) => {
  const Component = backgrounds[background];
  return ReactDOMServer.renderToStaticMarkup(<Component {...color} />);
};

export const getBg = (background: Backgrounds, color: IColor) => {
  const uri = encodeURIComponent(getBgSVG(background, color));
  return `url("data:image/svg+xml,${uri}")`;
};
