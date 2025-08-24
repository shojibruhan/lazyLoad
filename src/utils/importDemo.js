import { lazy } from "react";

export default function importDemos(file) {
  return lazy(() => import(`../components/${file}`));
}
