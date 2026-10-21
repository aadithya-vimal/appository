"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type ColorMode = "light" | "dark";

interface ColorModeContextValue {
  mode: ColorMode;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
}

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: "light",
  toggleMode: () => {},
  setMode: () => {},
});

const STORAGE_KEY = "appository_color_mode";

function applyMode(mode: ColorMode) {
  document.documentElement.classList.toggle("dark", mode === "dark");
}

export const ColorModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ColorMode>("light");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ColorMode | null;
    const initial =
      saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    setModeState(initial);
    applyMode(initial);
  }, []);

  const setMode = (next: ColorMode) => {
    setModeState(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyMode(next);
  };

  const toggleMode = () => setMode(mode === "light" ? "dark" : "light");

  return (
    <ColorModeContext.Provider value={{ mode, toggleMode, setMode }}>
      {children}
    </ColorModeContext.Provider>
  );
};

export const useColorMode = () => useContext(ColorModeContext);
