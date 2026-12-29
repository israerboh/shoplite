import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";
import { viderPanier } from "../cart/cartSlice";
import { afficherToast } from "../ui/uiSlice";

export const creerCommande = createAsyncThunk(
  "orders/creerCommande",
  async ({ livraison, modePaiement }, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    const { items, promo } = state.cart;
    const user = state.auth.user;

    if (!items || items.length === 0) {
      return rejectWithValue("Votre panier est vide.");
    }

    try {
      // 1. Vérifier le stock réel de chaque produit avant validation
      const produitsActuels = await Promise.all(
        items.map(async (item) => {
          const { donnees } = await requete(`/products/${item.id}`);
          return { item, produit: donnees };
        })
      );

      for (const { item, produit } of produitsActuels) {
        if (!produit || produit.stock < item.quantite) {
          return rejectWithValue(
            `Stock insuffisant pour « ${item.titre} » (${produit?.stock ?? 0} restant(s)).`
          );
        }
      }

      // 2. Calculs en centimes (identiques aux sélecteurs panier)
      const sousTotal = items.reduce((s, i) => s + i.prix * i.quantite, 0);
      const livraisonPrix = sousTotal >= 50000 ? 0 : 3500;
      const remise = promo ? Math.round((sousTotal * promo.pourcentage) / 100) : 0;
      const total = Math.max(0, sousTotal + livraisonPrix - remise);

      // 3. Créer la commande dans /orders
      const numero = `SL-${Date.now().toString().slice(-6)}`;
      const nouvelleCommande = {
        numero,
        userId: user?.id ?? null,
        clientNom: livraison.nom,
        clientEmail: user?.email ?? "",
        livraison,
        modePaiement,
        items: items.map(({ id, titre, prix, quantite }) => ({
          productId: id,
          titre,
          prix,
          quantite,
        })),
        promo: promo ? { code: promo.code, pourcentage: promo.pourcentage } : null,
        sousTotal,
        livraisonPrix,
        remise,
        total,
        statut: "en_preparation",
        creeLe: new Date().toISOString(),
      };

      const { donnees: commandeCree } = await requete("/orders", {
        method: "POST",
        body: JSON.stringify(nouvelleCommande),
      });

      // 4. Décrémenter le stock côté json-server
      await Promise.all(
        produitsActuels.map(({ item, produit }) =>
          requete(`/products/${item.id}`, {
            method: "PATCH",
            body: JSON.stringify({ stock: produit.stock - item.quantite }),
          })
        )
      );

      dispatch(viderPanier());
      dispatch(
        afficherToast({
          type: "succes",
          message: `Commande ${commandeCree.numero} confirmée.`,
        })
      );

      return commandeCree;
    } catch (e) {
      return rejectWithValue(e.message || "Impossible de valider la commande.");
    }
  }
);

export const fetchCommandes = createAsyncThunk(
  "orders/fetchCommandes",
  async ({ userId = null, estAdmin = false } = {}, { rejectWithValue }) => {
    try {
      const chemin = estAdmin
        ? "/orders?_sort=creeLe&_order=desc"
        : `/orders?userId=${encodeURIComponent(userId)}&_sort=creeLe&_order=desc`;
      const { donnees } = await requete(chemin);
      return Array.isArray(donnees) ? donnees : [];
    } catch (e) {
      return rejectWithValue(e.message || "Erreur de chargement des commandes.");
    }
  }
);

export const changerStatutCommande = createAsyncThunk(
  "orders/changerStatutCommande",
  async ({ id, statut }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ statut }),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message || "Mise à jour impossible.");
    }
  }
);

const initialState = {
  items: [],
  derniereCommande: null,
  statut: "idle", // "idle" | "loading" | "succeeded" | "failed"
  creationStatut: "idle",
  erreur: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    reinitialiserCreation(state) {
      state.creationStatut = "idle";
      state.erreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(creerCommande.pending, (state) => {
        state.creationStatut = "loading";
        state.erreur = null;
      })
      .addCase(creerCommande.fulfilled, (state, action) => {
        state.creationStatut = "succeeded";
        state.derniereCommande = action.payload;
        state.items.unshift(action.payload);
      })
      .addCase(creerCommande.rejected, (state, action) => {
        state.creationStatut = "failed";
        state.erreur = action.payload ?? "Erreur lors de la commande.";
      })
      .addCase(fetchCommandes.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchCommandes.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCommandes.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? "Erreur de chargement.";
      })
      .addCase(changerStatutCommande.fulfilled, (state, action) => {
        const idx = state.items.findIndex((o) => o.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export const { reinitialiserCreation } = ordersSlice.actions;
export default ordersSlice.reducer;