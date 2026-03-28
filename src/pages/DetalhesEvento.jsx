import styles from "./DetalhesEvento.module.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function DetalhesEvento() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function getEvento() {
      setIsLoading(true);
      try {
        const resposta = await axios.get(
          `https://699333778f29113acd405524.mockapi.io/events/${id}`
        );
        setEvento(resposta.data);
      } catch (error) {
        console.error("Erro ao buscar evento:", error);
      } finally {
        setIsLoading(false);
      }
    }

    getEvento();
  }, [id]);

  if (isLoading) return <p>Carregando...</p>;
  if (!evento) return <p>Evento não encontrado</p>;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>{evento.title}</h2>

        <div className={styles.imageContainer}>
          <img src={evento.image} alt={evento.title} className={styles.image} />
        </div>

        <div className={styles.content}>
          <p className={styles.description}>{evento.description}</p>
          <p className={styles.date}>{evento.date}</p>
          <p className={styles.bold}>{evento.location}</p>
          <p className={styles.bold}>{evento.category}</p>
        </div>
      </div>
      <div className={styles.buttonContainer}>
        <button
          className={styles.voltarButton}
          onClick={() => navigate("/lista-eventos")}
        >
          ← Voltar para Lista de Eventos
        </button>
      </div>
    </div>
  );
}
