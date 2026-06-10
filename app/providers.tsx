"use client";

import { Provider } from "react-redux";
import { useEffect } from "react";
import { store, setLoading } from "./store";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Simulate loading for smooth entrance
    const timer = setTimeout(() => {
      store.dispatch(setLoading(false));
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return <Provider store={store}>{children}</Provider>;
}