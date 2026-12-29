import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

export const PAR_PAGE = 12;

export const fetchProduits = createAsyncThunk(
  "products/fetchProduits",
  async ({ q = "", cat = "", tri = "", page = 1 } = {}, { signal, rejectWithValue }) => {
    const p = new URLSearchParams({ _page: page, _limit: PAR_PAGE });

    if (q) p.set("q", q);
    if (cat) p.set("categoryId", cat);
    if (tri === "prix_asc") {
      p.set("_sort", "prix");
      p.set("_order", "asc");
    }
    if (tri === "prix_desc") {
      p.set("_sort", "prix");
      p.set("_order", "desc");
    }
    if (tri === "note_desc") {
      p.set("_sort", "note");
      p.set("_order", "desc");
    }

    try {
      const { donnees, total } = await requete(`/products?${p.toString()}`, { signal });
      return { items: donnees, total };
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const createProduit = createAsyncThunk(
  "products/createProduit",
  async (produit, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/products", {
        method: "POST",
        body: JSON.stringify({
          ...produit,
          prix: Number(produit.prix),
          stock: Number(produit.stock),
          categoryId: Number(produit.categoryId),
          note: produit.note ?? 4.5,
          nbAvis: produit.nbAvis ?? 0,
          creeLe: new Date().toISOString().slice(0, 10),
        }),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message || "Création impossible.");
    }
  }
);

export const updateProduit = createAsyncThunk(
  "products/updateProduit",
  async ({ id, patch }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message || "Mise à jour impossible.");
    }
  }
);

export const deleteProduit = createAsyncThunk(
  "products/deleteProduit",
  async (id, { rejectWithValue }) => {
    try {
      await requete(`/products/${id}`, { method: "DELETE" });
      return id;
    } catch (e) {
      return rejectWithValue(e.message || "Suppression impossible.");
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  statut: "idle", // "idle" | "loading" | "succeeded" | "failed"
  erreur: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduits.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchProduits.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchProduits.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(createProduit.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.total += 1;
      })
      .addCase(updateProduit.fulfilled, (state, action) => {
        const idx = state.items.findIndex(
          (p) => String(p.id) === String(action.payload.id)
        );
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteProduit.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (p) => String(p.id) !== String(action.payload)
        );
        state.total = Math.max(0, state.total - 1);
      });
  },
});

export default productsSlice.reducer;