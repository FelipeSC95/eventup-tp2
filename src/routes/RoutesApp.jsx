import { Routes, Route } from "react-router-dom";
import ListaEventos from "../pages/ListaEventos";
import Login from "../pages/Login";
import DetalhesEvento from "../pages/DetalhesEvento";
import NovoEvento from "../pages/NovoEvento";

export default function RoutesApp({ setIsAuthenticated }) {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login setIsAuthenticated={setIsAuthenticated} />}
      />
      <Route path="/lista-eventos" element={<ListaEventos />} />
      <Route path="/detalhes-evento/:id" element={<DetalhesEvento />} />
      <Route path="/novo-evento" element={<NovoEvento />} />
    </Routes>
  );
}
