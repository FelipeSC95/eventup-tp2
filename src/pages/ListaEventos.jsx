import styles from "./ListaEventos.module.css";
import axios from "axios";
import CardEvento from "../components/CardEvento.jsx";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ListaEventos() {
  const [eventos, setEventos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [eventoEdit, setEventoEdit] = useState(null);
  const [busca, setBusca] = useState("");
  const navigate = useNavigate();

  async function getEventos() {
    setIsLoading(true);
    try {
      const resposta = await axios.get(
        "https://699333778f29113acd405524.mockapi.io/events"
      );
      setEventos(resposta.data);
    } catch (error) {
      alert.error("Erro ao buscar os eventos:", error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getEventos();
  }, []);

  if (isLoading) {
    return <p>Carregando a Lista de Eventos...</p>;
  }

  async function deleteEventos(id) {
    try {
      await axios.delete(
        `https://699333778f29113acd405524.mockapi.io/events/${id}`
      );

      setEventos((prev) => prev.filter((e) => e.id !== id));
      toast.error("Evento removido!");
    } catch (error) {
      toast.error("Erro ao deletar evento");
    }
  }

  const addEvento = (evento) => {
    setEventos([...eventos, evento]);
    toast.success("Evento adicionado com sucesso!");
  };

  const iniciarEdit = (evento, id) => {
    setEventoEdit(evento);
  };

  const saveEdit = (eventoUpdate) => {
    const newList = [...eventos];
    newList[id] = eventoUpdate;
    setEventos(newList);
    setEventoEdit(null);
    notifyEdit();
  };

  const notifyAdd = () => toast.success("Evento adicionado com sucesso!");
  const notifyEdit = () => toast.info("Evento editado com sucesso!");
  const notifyRemove = () => toast.error("Evento removido!");

  return (
    <div className={styles.list}>
      <h2>Lista de Eventos</h2>
      <div className={styles.buscaContainer}>
        <input
          type="text"
          placeholder="Buscar Eventos..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className={styles.inputBusca}
        />
      </div>
      <ul className={styles.eventList}>
        {eventos
          .filter((evento) =>
            evento.title.toLowerCase().includes(busca.toLowerCase())
          )
          .map((evento) => (
            <li key={evento.id} className={styles.eventItem}>
              <CardEvento
                id={evento.id}
                image={evento.image}
                title={evento.title}
                description={evento.description}
                date={evento.date}
                location={evento.location}
                category={evento.category}
                evento={evento}
                onDelete={deleteEventos}
                addEvento={addEvento}
                eventoEdit={eventoEdit}
                saveEdit={saveEdit}
                iniciarEdit={iniciarEdit}
              />
            </li>
          ))}
      </ul>
      <ToastContainer />
    </div>
  );
}
