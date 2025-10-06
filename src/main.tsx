import { StrictMode } from "react";
import "./index.css";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = document.getElementById("root");

ReactDOM.createRoot(root!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
