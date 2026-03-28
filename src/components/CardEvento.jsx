import styles from "./CardEvento.module.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function CardEvento({
  id,
  image,
  title,
  description,
  date,
  location,
  category,
  onDelete,
  evento,
  iniciarEdit,
}) {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
      </div>
      <div className={styles.content}>
        <Link to={`/detalhes-evento/${id}`} className={styles.titleLink}>
          {title}
        </Link>
        <p>{description}</p>
        <p>{date}</p>
        <p className={styles.bold}>{location}</p>
        <p className={styles.bold}>{category}</p>
        <div className={styles.buttonGroup}>
          <button
            className={styles.button}
            onClick={() => navigate("/novo-evento", { state: { evento } })}
          >
            Editar
          </button>
          <button
            className={styles.buttonExclude}
            onClick={(e) => {
              onDelete(evento.id);
            }}
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}
