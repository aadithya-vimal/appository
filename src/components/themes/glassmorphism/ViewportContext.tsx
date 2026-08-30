"use client";

import React, { createContext, useContext } from "react";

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
  viewportMode?: ViewportMode;
  children: React.ReactNode;
}> = ({ viewportMode = "desktop", children }) => {
  const isMobileView = viewportMode === "mobile";
  const isTabletView = viewportMode === "tablet";

  return (
    <ViewportContext.Provider value={{ viewportMode, isMobileView, isTabletView }}>
      {children}
    </ViewportContext.Provider>
  );
};

export const useViewport = () => useContext(ViewportContext);
