// ============================================================
// IMPORTS
// ============================================================
import { create } from "zustand";

// ============================================================
// ZUSTAND SETS GLOBAL STATE THAT WORKS THROUGHOUT THE PROJECT
// THEN
// SET STATE IN LOCALSTORAGE SO USERS CAN USE THIER LAST THEME
// WITHOUT SETTING IT AGAIN
// ============================================================
export const useThemeStore = create((set) => ({
    theme: localStorage.getItem("preferred-theme") || "forest",
    setTheme:(theme) => {
    localStorage.setItem("preferred-theme", theme);
    set({theme})
    },
}));

