import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

function nettoyerUtilisateur(user) {
  const { password, ...sansMotDePasse } = user;
  return sansMotDePasse;
}

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    const emailPropre = email.trim().toLowerCase();
    try {
      const { donnees } = await requete(
        `/users?email=${encodeURIComponent(emailPropre)}`
      );
      const utilisateur = Array.isArray(donnees) ? donnees[0] : null;
      if (!utilisateur || utilisateur.password !== password) {
        return rejectWithValue("Email ou mot de passe incorrect");
      }
      return nettoyerUtilisateur(utilisateur);
    } catch (e) {
      return rejectWithValue(e.message || "Erreur de connexion");
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ nom, email, password }, { rejectWithValue }) => {
    const emailPropre = email.trim().toLowerCase();
    try {
      const { donnees: existants } = await requete(
        `/users?email=${encodeURIComponent(emailPropre)}`
      );
      if (Array.isArray(existants) && existants.length > 0) {
        return rejectWithValue("Cet email est déjà utilisé.");
      }

      const { donnees: cree } = await requete("/users", {
        method: "POST",
        body: JSON.stringify({
          nom: nom.trim(),
          email: emailPropre,
          password,
          role: "client",
        }),
      });

      return nettoyerUtilisateur(cree);
    } catch (e) {
      return rejectWithValue(e.message || "Erreur lors de l'inscription");
    }
  }
);

const initialState = {
  user: null, // { id, nom, email, role }
  statut: "idle", // "idle" | "loading" | "succeeded" | "failed"
  erreur: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.statut = "idle";
      state.erreur = null;
    },
    clearAuthError(state) {
      state.erreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? "Email ou mot de passe incorrect";
      })
      .addCase(register.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? "Erreur d'inscription";
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;