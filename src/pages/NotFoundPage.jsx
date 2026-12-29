import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <section className="empty-box">
      <h1>404 — Page introuvable</h1>
      <p>L&apos;adresse demandée n&apos;existe pas.</p>
      <Link to="/">
        <Button>Retour à l&apos;accueil</Button>
      </Link>
    </section>
  );
}