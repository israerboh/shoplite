import { createSelector } from "@reduxjs/toolkit";

export const LIVRAISON_GRATUITE_DES = 50000; // 500,00 MAD en centimes
export const FRAIS_LIVRAISON = 3500; // 35,00 MAD en centimes

export const selectItems = (state) => state.cart.items;
export const selectPromo = (state) => state.cart.promo;
export const selectPromoStatut = (state) => state.cart.promoStatut;
export const selectPromoErreur = (state) => state.cart.promoErreur;

export const selectNombreArticles = createSelector([selectItems], (items) =>
  items.reduce((n, i) => n + i.quantite, 0)
);

export const selectSousTotal = createSelector([selectItems], (items) =>
  items.reduce((t, i) => t + i.prix * i.quantite, 0)
);

export const selectLivraison = createSelector([selectSousTotal], (st) =>
  st === 0 || st >= LIVRAISON_GRATUITE_DES ? 0 : FRAIS_LIVRAISON
);

export const selectRemise = createSelector(
  [selectSousTotal, selectPromo],
  (st, promo) => (promo ? Math.round((st * promo.pourcentage) / 100) : 0)
);

export const selectTotal = createSelector(
  [selectSousTotal, selectLivraison, selectRemise],
  (st, livraison, remise) => Math.max(0, st + livraison - remise)
);

export const selectManqueLivraisonGratuite = createSelector(
  [selectSousTotal],
  (st) => (st === 0 || st >= LIVRAISON_GRATUITE_DES ? 0 : LIVRAISON_GRATUITE_DES - st)
);