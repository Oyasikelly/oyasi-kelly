// Colour themes shared by the theme switcher and the root layout.
// The CSS for each theme lives in app/globals.css under [data-theme="..."].
export const THEMES = [
	{ id: "emerald", name: "Emerald", accent: "#00ff99", bg: "#1c1c22" },
	{ id: "ocean", name: "Ocean", accent: "#38bdf8", bg: "#0b1220" },
	{ id: "sunset", name: "Sunset", accent: "#ff7a59", bg: "#1a1214" },
	{ id: "violet", name: "Violet", accent: "#a78bfa", bg: "#141120" },
	{ id: "gold", name: "Gold", accent: "#fbbf24", bg: "#16140f" },
	{ id: "light", name: "Light", accent: "#0f766e", bg: "#f7f6f2" },
];

export const THEME_STORAGE_KEY = "theme";

// Runs before first paint (inlined in app/layout.jsx) so a saved theme never flashes the default
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
