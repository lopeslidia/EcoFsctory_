import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { EcoFactoryProvider } from "./context/EcoFactoryContext";

import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <EcoFactoryProvider>

        <App />

      </EcoFactoryProvider>

    </BrowserRouter>

  </React.StrictMode>
);