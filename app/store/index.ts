import { createSlice, configureStore, type PayloadAction } from "@reduxjs/toolkit";

interface PortfolioState {
  currentSection: string;
  isLoading: boolean;
  theme: 'dark' | 'light';
  mousePosition: { x: number; y: number };
  scrollProgress: number;
}

const initialState: PortfolioState = {
  currentSection: 'hero',
  isLoading: true,
  theme: 'dark',
  mousePosition: { x: 0, y: 0 },
  scrollProgress: 0,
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
  },
});

export const { setSection, setLoading, setMousePosition, setScrollProgress } = portfolioSlice.actions;

export const store = configureStore({
  reducer: {
    portfolio: portfolioSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;