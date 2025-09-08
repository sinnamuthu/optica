import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // ✅ important
import App from "./App.jsx";
import "./index.css";
import AOS from "aos";
import "aos/dist/aos.css";


AOS.init();

ReactDOM.createRoot(document.getElementById("root")).render(
  // <React.StrictMode>
    <BrowserRouter  basename={import.meta.env.BASE_URL} > {/* ✅ must wrap App */}
      <App />
    </BrowserRouter>
  // </React.StrictMode>
);
