import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

export const verifierCodePromo = createAsyncThunk(
  "cart/verifierCodePromo",
  async (codeSaisi, { rejectWithValue }) => {
    const code = codeSaisi.trim().toUpperCase();
    if (!code) {
      return rejectWithValue("Saisissez un code promo.");
    }

    try {
      const { donnees } = await requete(
        `/promos?code=${encodeURIComponent(code)}&actif=true`
      );
      if (!Array.isArray(donnees) || donnees.length === 0) {
        return rejectWithValue("Code promo invalide ou inactif.");
      }
      return donnees[0]; // { id, code, pourcentage, actif }
    } catch (e) {
      return rejectWithValue(e.message || "Erreur lors de la vérification.");
    }
  }
);

const initialState = {
  items: [], // { id, titre, prix, image, stock, quantite }
  promo: null, // { id, code, pourcentage, actif } | null
  promoStatut: "idle", // "idle" | "loading" | "succeeded" | "failed"
  promoErreur: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    ajouterAuPanier(state, action) {
      const { produit, quantite = 1 } = action.payload;
      if (!produit || produit.stock <= 0) return;

      const ligne = state.items.find((i) => i.id === produit.id);
      if (ligne) {
        ligne.stock = produit.stock;
        ligne.quantite = Math.min(ligne.quantite + quantite, produit.stock);
      } else {
        state.items.push({
          id: produit.id,
          titre: produit.titre,
          prix: produit.prix,
          image: produit.images?.[0] ?? produit.image ?? "",
          stock: produit.stock,
          quantite: Math.min(Math.max(1, quantite), produit.stock),
        });
      }
    },
    changerQuantite(state, action) {
      const { id, quantite } = action.payload;
      const ligne = state.items.find((i) => i.id === id);
      if (!ligne) return;
      ligne.quantite = Math.max(1, Math.min(quantite, ligne.stock));
    },
    retirerDuPanier(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    retirerPromo(state) {
      state.promo = null;
      state.promoStatut = "idle";
      state.promoErreur = null;
    },
    viderPanier() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifierCodePromo.pending, (state) => {
        state.promoStatut = "loading";
        state.promoErreur = null;
      })
      .addCase(verifierCodePromo.fulfilled, (state, action) => {
        state.promoStatut = "succeeded";
        state.promo = action.payload;
        state.promoErreur = null;
      })
      .addCase(verifierCodePromo.rejected, (state, action) => {
        state.promoStatut = "failed";
        state.promoErreur = action.payload ?? "Code promo invalide.";
      });
  },
});

export const {
  ajouterAuPanier,
  changerQuantite,
  retirerDuPanier,
  retirerPromo,
  viderPanier,
} = cartSlice.actions;

export default cartSlice.reducer;