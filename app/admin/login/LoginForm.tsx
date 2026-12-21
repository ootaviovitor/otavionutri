"use client";

import { useActionState } from "react";
import { signInAction, type LoginState } from "./actions";

const initialState: LoginState = { error: null };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signInAction, initialState);

  return (
    <form action={formAction} className="admin-login__form">
      <div className="field">
        <label className="field__label" htmlFor="admin-password">
          Senha de acesso
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          className="field__input"
          autoComplete="current-password"
          autoFocus
          required
        />
      </div>

      {state?.error ? (
        <p className="form-feedback form-feedback--error" role="alert">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn btn--primary"
        disabled={pending}
      >
        {pending ? "Verificando..." : "Entrar"}
      </button>
    </form>
  );
}
