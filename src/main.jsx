
import { BrowserRouter } from "react-router-dom";
const { createRoot } = require("react-dom/client");
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App/>
  </BrowserRouter>
)
