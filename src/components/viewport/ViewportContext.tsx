"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ViewportMode = "desktop" | "tablet" | "mobile";

interface ViewportContextType {
  viewportMode: ViewportMode;
  isMobileView: boolean;
  isTabletView: boolean;
}

const ViewportContext = createContext<ViewportContextType>({
  viewportMode: "desktop",
  isMobileView: false,
  isTabletView: false,
});

export const ViewportProvider: React.FC<{
  /** Force a viewport width. When omitted, the real device width is detected. */
  viewportMode?: ViewportMode;
  children: React.ReactNode;
}> = ({ viewportMode, children }) => {
  const [detected, setDetected] = useState<ViewportMode>("desktop");

  useEffect(() => {
    if (viewportMode) return;
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setDetected(query.matches ? "mobile" : "desktop");
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [viewportMode]);

  const mode = viewportMode ?? detected;

  return (
    <ViewportContext.Provider
      value={{
        viewportMode: mode,
        isMobileView: mode === "mobile",
        isTabletView: mode === "tablet",
      }}
    >
      {children}
    </ViewportContext.Provider>
  );
};

export const useViewport = () => useContext(ViewportContext);
