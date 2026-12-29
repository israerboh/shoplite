
import { Link, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || "/";

  return (
    <section className="auth-page">
      <h1>Connexion</h1>
      <LoginForm onSucces={() => navigate(destination, { replace: true })} />
      <p className="drawer-meta">
        Pas encore de compte ? <Link to="/inscription">S&apos;inscrire</Link>
      </p>
    </section>
  );
}