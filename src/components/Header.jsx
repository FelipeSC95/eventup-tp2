import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header({ isAuthenticated }) {
  return (
    <header className={styles.header}>
      <h1>EventUp</h1>

      {isAuthenticated && (
        <nav className={styles.nav}>
          <Link to="/lista-eventos">Lista de Eventos</Link>
          <Link to="/novo-evento">Novo Evento</Link>
        </nav>
      )}
    </header>
  );
}
