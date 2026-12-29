import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  drawerOuvert: false,
  toasts: [], // { id, type: "succes" | "erreur" | "info", message }
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    ouvrirDrawer(state) {
      state.drawerOuvert = true;
    },
    fermerDrawer(state) {
      state.drawerOuvert = false;
    },
    basculerDrawer(state) {
      state.drawerOuvert = !state.drawerOuvert;
    },
    afficherToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare({ type = "info", message }) {
        return {
          payload: {
            id: nanoid(),
            type,
            message,
          },
        };
      },
    },
    retirerToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  ouvrirDrawer,
  fermerDrawer,
  basculerDrawer,
  afficherToast,
  retirerToast,
} = uiSlice.actions;

export default uiSlice.reducer;