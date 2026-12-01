import { createRoot } from "react-dom/client";
// Bootstrap CSS ek baar yahan import kiya, ab har drill mein className="btn btn-primary" jaise classes chalengi
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";

// React yahan se shuru hota hai: <App /> ko #root div ke andar render karo
createRoot(document.getElementById("root")).render(<App />);
