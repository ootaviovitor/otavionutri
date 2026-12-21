"use client";

import { useActionState } from "react";
import {
  adminUnsubscribeAction,
  type UnsubscribeState,
} from "../../actions";

interface UnsubscribeActionsProps {
  subscriberId: string;
  token: string;
  emailActive: boolean;
  whatsappActive: boolean;
  isActive: boolean;
}

const initialState: UnsubscribeState = { error: null, success: null };

export function UnsubscribeActions({
  subscriberId,
  token,
  emailActive,
  whatsappActive,
  isActive,
}: UnsubscribeActionsProps) {
  const [state, formAction, pending] = useActionState(
    adminUnsubscribeAction,
    initialState
  );

  const hasAnyActive = emailActive || whatsappActive || isActive;

  return (
    <div className="admin-detail-actions">
      {hasAnyActive ? (
        <form
          action={formAction}
          className="admin-actions"
          onSubmit={(event) => {
            const submitter = (event.nativeEvent as SubmitEvent)
              .submitter as HTMLButtonElement | null;
            const channel = submitter?.value ?? "all";
            const label =
              channel === "email"
                ? "revogar o consentimento de e-mail"
                : channel === "whatsapp"
                  ? "remover o WhatsApp"
                  : "descadastrar em todos os canais";
            if (!window.confirm(`Tem certeza que deseja ${label}?`)) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="subscriberId" value={subscriberId} />
          <input type="hidden" name="token" value={token} />

          <button
            type="submit"
            name="channel"
            value="email"
            className="btn btn--secondary"
            disabled={pending || !emailActive}
          >
            Revogar e-mail
          </button>

          <button
            type="submit"
            name="channel"
            value="whatsapp"
            className="btn btn--secondary"
            disabled={pending || !whatsappActive}
          >
            Remover WhatsApp
          </button>

          <button
            type="submit"
            name="channel"
            value="all"
            className="btn btn--ghost"
            disabled={pending || !isActive}
          >
            Descadastrar tudo
          </button>
        </form>
      ) : (
        <p className="admin-card__hint">
          Nenhum consentimento ativo para revogar.
        </p>
      )}

      {state.error ? (
        <p className="form-feedback form-feedback--error" role="alert">
          {state.error}
        </p>
      ) : null}

      {state.success ? (
        <p className="form-feedback form-feedback--success" role="status">
          {state.success}
        </p>
      ) : null}
    </div>
  );
}
