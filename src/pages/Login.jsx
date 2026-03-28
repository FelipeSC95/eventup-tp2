import styles from "./Login.module.css";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const productSchema = yup.object().shape({
  email: yup
    .string()
    .email("Email inválido")
    .required("O e-mail é obrigatório"),
  password: yup
    .string()
    .required("A senha é obrigatória")
    .min(6, "A senha deve ter no mínimo 6 caracteres"),
});

export default function Login({ setIsAuthenticated }) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchema),
    mode: "onSubmit",
  });

  function onSubmit(data) {
    setIsAuthenticated(true);
    navigate("/lista-eventos");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Login</h2>
      <div className="LoginDiv">
        <input
          type="email"
          id="email"
          name="email"
          placeholder="E-mail"
          {...register("email")}
          className={styles.inputField}
        />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </div>
      <div className="LoginDiv">
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Senha"
          {...register("password")}
          className={styles.inputField}
        />
        {errors.password && (
          <p className={styles.error}>{errors.password.message}</p>
        )}
      </div>
      <button type="submit" className={styles.button}>
        Sign In
      </button>
    </form>
  );
}
