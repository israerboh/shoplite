import Badge from "../../components/ui/Badge";

const STATUTS = {
  en_preparation: { label: "En préparation", color: "warning" },
  expediee: { label: "Expédiée", color: "info" },
  livree: { label: "Livrée", color: "success" },
  annulee: { label: "Annulée", color: "danger" },
};

export default function OrderStatusBadge({ statut }) {
  const cfg = STATUTS[statut] ?? { label: statut || "Inconnu", color: "neutral" };
  return <Badge color={cfg.color}>{cfg.label}</Badge>;
}