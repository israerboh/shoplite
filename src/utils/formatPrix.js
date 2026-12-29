const formatterMAD = new Intl.NumberFormat("fr-MA", {
  style: "currency",
  currency: "MAD",
});

export function formatPrix(centimes) {
  const valeur = Number.isFinite(centimes) ? centimes / 100 : 0;
  return formatterMAD.format(valeur);
}