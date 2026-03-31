import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import {BrowserRouter} from "react-router-dom"
// const h1 = React.createElement("h1", null, "Hello World!");

const root = createRoot(document.getElementById("root"));

root.render(
  <App />
);