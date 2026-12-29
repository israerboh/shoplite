export function validerLivraison(valeurs) {
  const erreurs = {};

  if (!valeurs.nom.trim()) erreurs.nom = "Nom complet obligatoire.";
  if (!valeurs.adresse.trim()) erreurs.adresse = "Adresse obligatoire.";
  if (!valeurs.ville.trim()) erreurs.ville = "Ville obligatoire.";
  if (!/^\d{5}$/.test(valeurs.codePostal.trim())) {
    erreurs.codePostal = "Code postal invalide (5 chiffres).";
  }
  if (!/^0[5-7]\d{8}$/.test(valeurs.telephone.replace(/\s+/g, ""))) {
    erreurs.telephone = "Numéro invalide (format : 06XXXXXXXX).";
  }

  return erreurs;
}

export function luhnValide(numero) {
  const chiffres = numero.replace(/\D/g, "");
  if (chiffres.length < 13 || chiffres.length > 19) return false;

  let somme = 0;
  let doubler = false;
  for (let i = chiffres.length - 1; i >= 0; i -= 1) {
    let n = Number(chiffres[i]);
    if (doubler) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    somme += n;
    doubler = !doubler;
  }
  return somme % 10 === 0;
}

export function validerPaiement(valeurs) {
  if (valeurs.mode !== "carte") return {};
  const erreurs = {};

  if (!luhnValide(valeurs.numeroCarte)) {
    erreurs.numeroCarte = "Numéro de carte invalide.";
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(valeurs.expiration.trim())) {
    erreurs.expiration = "Format attendu : MM/AA.";
  }
  if (!/^\d{3}$/.test(valeurs.cvv.trim())) {
    erreurs.cvv = "CVV invalide (3 chiffres).";
  }

  return erreurs;
}