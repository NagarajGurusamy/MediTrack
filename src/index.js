import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BatchProvider } from "./context/BatchContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BatchProvider>
    <App />
  </BatchProvider>
);


