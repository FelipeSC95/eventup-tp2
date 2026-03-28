import styles from "./NovoEvento.module.css";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

export default function NovoEvento() {
  const navigate = useNavigate();
  const location = useLocation();
  const eventoEdit = location.state?.evento;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [locationField, setLocationField] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (eventoEdit) {
      setTitle(eventoEdit.title);
      setDescription(eventoEdit.description);
      setDate(eventoEdit.date);
      setLocationField(eventoEdit.location);
      setCategory(eventoEdit.category);
    }
  }, [eventoEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !date.trim() ||
      !locationField.trim() ||
      !category.trim()
    ) {
      toast.warning("Por favor, preencha todos os campos!");
      return;
    }

    const evento = {
      title,
      description,
      date,
      location: locationField,
      category,
    };

    try {
      if (eventoEdit) {
        await axios.put(
          `https://699333778f29113acd405524.mockapi.io/events/${eventoEdit.id}`,
          evento
        );
        toast.info("Evento editado com sucesso!");
      } else {
        await axios.post(
          "https://699333778f29113acd405524.mockapi.io/events",
          evento
        );
        toast.success("Evento criado com sucesso!");
      }

      navigate("/lista-eventos");
    } catch (error) {
      toast.error("Erro ao salvar evento");
    }
  };

  return (
    <div>
      <ToastContainer />
      <form onSubmit={handleSubmit} className={styles.novoEventoForm}>
        <input
          type="text"
          placeholder="Titulo..."
          className={styles.novoEventoInput}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description..."
          className={styles.novoEventoInput}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          className={styles.novoEventoInput}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Local..."
          className={styles.novoEventoInput}
          value={locationField}
          onChange={(e) => setLocationField(e.target.value)}
        />

        <input
          type="text"
          placeholder="Categoria..."
          className={styles.novoEventoInput}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit" className={styles.novoEventoButton}>
          {eventoEdit ? "Salvar edição" : "Adicionar"}
        </button>
      </form>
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
