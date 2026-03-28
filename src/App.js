import "./global.css";
import RoutesApp from "./routes/RoutesApp.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { useState } from "react";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <div className="container">
        <Header isAuthenticated={isAuthenticated} />
        <div className="content">
          <RoutesApp setIsAuthenticated={setIsAuthenticated} />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
