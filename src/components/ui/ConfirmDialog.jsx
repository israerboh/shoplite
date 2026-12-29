
import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
  ouverte,
  message = "Êtes-vous sûr ?",
  onConfirmer,
  onAnnuler,
}) {
  return (
    <Modal ouverte={ouverte} titre="Confirmation" onFermer={onAnnuler}>
      <p>{message}</p>
      <div className="modal-actions">
        <Button variant="secondary" onClick={onAnnuler}>
          Annuler
        </Button>
        <Button variant="danger" onClick={onConfirmer}>
          Confirmer
        </Button>
      </div>
    </Modal>
  );
}