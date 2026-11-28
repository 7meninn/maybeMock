import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// React yahan se shuru hota hai: <App /> ko #root div ke andar render karo
createRoot(document.getElementById("root")).render(<App />);
