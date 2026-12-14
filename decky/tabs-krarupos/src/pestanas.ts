// Pestañas de Steam que se mantienen, en este orden, antes de las colecciones.
// IDs posibles: GreatOnDeck, AllGames, Installed, Favorites, Collections, DesktopApps, Soundtracks
export const PESTANAS_STEAM: string[] = [];

// Colecciones de Steam (por nombre exacto) que se muestran como pestaña, en este orden.
// "Favoritos" es especial: usa la colección interna de favoritos de Steam.
export const COLECCIONES: string[] = ["Favoritos", "Seba", "xxxx", "AAA", "Nintendo", "Terminados", "Apps"];

// Colecciones internas de Steam que se pueden poner en COLECCIONES con este nombre.
export const COLECCIONES_SISTEMA: Record<string, string> = { Favoritos: "favorite" };
