import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "./authSlice";
import Button from "../../components/ui/Button";

export default function RegisterForm({ onSucces }) {
  const dispatch = useDispatch();
  const { statut, erreur } = useSelector((state) => state.auth);

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [erreurLocale, setErreurLocale] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErreurLocale("");

    if (!nom.trim()) {
      setErreurLocale("Le nom est obligatoire.");
      return;
    }
    if (password.length < 6) {
      setErreurLocale("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (password !== confirmation) {
      setErreurLocale("Les mots de passe ne correspondent pas.");
      return;
    }

    const action = await dispatch(register({ nom, email, password }));
    if (register.fulfilled.match(action)) {
      onSucces?.(action.payload);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form" noValidate>
      <label className="form-field">
        <span>Nom complet</span>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
      </label>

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

      <label className="form-field">
        <span>Confirmer le mot de passe</span>
        <input
          type="password"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          required
        />
      </label>

      {(erreurLocale || erreur) && (
        <p className="field-error">{erreurLocale || erreur}</p>
      )}

      <Button type="submit" loading={statut === "loading"}>
        Créer un compte
      </Button>
    </form>
  );
}