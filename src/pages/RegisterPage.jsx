
import { Link, useLocation, useNavigate } from "react-router-dom";
import RegisterForm from "../features/auth/RegisterForm";

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || "/";

  return (
    <section className="auth-page">
      <h1>Inscription</h1>
      <RegisterForm onSucces={() => navigate(destination, { replace: true })} />
      <p className="drawer-meta">
        Déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </section>
  );
}