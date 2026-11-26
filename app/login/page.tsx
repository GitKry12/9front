"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <main className="page auth-page" id="main">
      <h1>Вход в личный кабинет</h1>
      <form action={action} className="auth-form">
        <label>Электронная почта
          <input name="email" type="email" autoComplete="username" defaultValue={state?.email} required />
        </label>
        <label>Пароль
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {state?.error && <p role="alert">{state.error}</p>}
        <button disabled={pending}>{pending ? "Проверяем…" : "Войти"}</button>
      </form>
    </main>
  );
}
