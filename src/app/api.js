export const API = "http://localhost:3001";

export async function requete(chemin, options = {}) {
  const res = await fetch(API + chemin, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`Erreur ${res.status}`);
  }

  return {
    donnees: await res.json(),
    total: Number(res.headers.get("X-Total-Count") ?? 0),
  };
}