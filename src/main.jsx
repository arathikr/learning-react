import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
// import DataBinding from "./components/data-binding/DataBinding.jsx";
// import DataBinding2 from "./components/data-binding/DataBinding2.jsx";
// import Flipkart from "./components/flipkart/Flipkart.jsx";
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js";
import FakestoreIndex from "./fakestore/FakestoreIndex.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Flipkart /> */}
    <FakestoreIndex />
  </StrictMode>,
);
