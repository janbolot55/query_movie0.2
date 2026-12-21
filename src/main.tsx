import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.scss";
import ReactQueryProviders from "./provider/ReactQueryProvaiders";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ReactQueryProviders>
      <App />
    </ReactQueryProviders>
  </BrowserRouter>
);
