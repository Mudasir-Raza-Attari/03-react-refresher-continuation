import { createRoot } from "react-dom/client";
import App from "./App";
import ThemeMode from "./ThemeMode";

createRoot(document.getElementById("root")).render(
  <div>
    <h2>Dawateislami</h2>
    {/* <App /> */}
    <ThemeMode />
  </div>,
);
