import { createSlice, configureStore, type PayloadAction } from "@reduxjs/toolkit";
import type { PlanetId } from "../lib/planets";
import { getBodyById } from "../lib/planets";

export type ViewMode = "orbit" | "planet";

interface PortfolioState {
  currentSection: string;
  isLoading: boolean;
  theme: "dark" | "light";
  mousePosition: { x: number; y: number };
  scrollProgress: number;
  viewMode: ViewMode;
  activePlanet: PlanetId | null;
  isTransitioning: boolean;
}

const initialState: PortfolioState = {
  currentSection: "hero",
  isLoading: true,
  theme: "dark",
  mousePosition: { x: 0, y: 0 },
  scrollProgress: 0,
  viewMode: "orbit",
  activePlanet: null,
  isTransitioning: false,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setSection: (state, action: PayloadAction<string>) => {
      state.currentSection = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setMousePosition: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.mousePosition = action.payload;
    },
    setScrollProgress: (state, action: PayloadAction<number>) => {
      state.scrollProgress = action.payload;
    },
    enterPlanet: (state, action: PayloadAction<PlanetId>) => {
      const body = getBodyById(action.payload);
      state.viewMode = "planet";
      state.activePlanet = action.payload;
      state.isTransitioning = true;
      if (body) state.currentSection = body.section;
    },
    returnToOrbit: (state) => {
      state.viewMode = "orbit";
      state.activePlanet = null;
      state.isTransitioning = true;
      state.currentSection = "hero";
    },
    setTransitioning: (state, action: PayloadAction<boolean>) => {
      state.isTransitioning = action.payload;
    },
  },
});

export const {
  setSection,
  setLoading,
  setMousePosition,
  setScrollProgress,
  enterPlanet,
  returnToOrbit,
  setTransitioning,
} = portfolioSlice.actions;

export const store = configureStore({
  reducer: {
    portfolio: portfolioSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;