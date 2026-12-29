import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./authSlice";
import Button from "../../components/ui/Button";

export default function LoginForm({ onSucces }) {
  const dispatch = useDispatch();
  const { statut, erreur } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const action = await dispatch(login({ email, password }));
    if (login.fulfilled.match(action)) {
      onSucces?.(action.payload);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form" noValidate>
      <label className="form-field">
        <span>Email</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label className="form-field">
        <span>Mot de passe</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>

      {erreur && <p className="field-error">{erreur}</p>}

      <Button type="submit" loading={statut === "loading"}>
        Se connecter
      </Button>
    </form>
  );
}