import styles from "./Login.module.css";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import type { SubmitEvent } from "react";
import { login } from "../../../services/auth.service";
import { setLocalStorage } from "../../../utils/storage";
import { Navigate } from "react-router-dom";
const Login = () => {
  const handlelogin = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const payload = {
      email: form.email.value,
      password: form.password.value,
    };
    const result = await login(payload);
    setLocalStorage("auth", result.token);
    return <Navigate to="/orders" replace />;
  };
  return (
    <main className={styles.login}>
      <div className={styles.card}>
        <h1 className={styles.tittle}>Login</h1>
        <form className={styles.form} onSubmit={handlelogin}>
          <Input
            label="email"
            name="email"
            id="email"
            type="email"
            placeholder="Insert Email"
            required
          />
          <Input
            label="password"
            name="password"
            id="password"
            type="password"
            placeholder="Insert Password"
            required
          />
          <Button type="submit">Login</Button>
        </form>
      </div>
    </main>
  );
};
export default Login;
