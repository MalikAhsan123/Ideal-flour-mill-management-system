// Client-side providers wrapper for Redux and Mantine
"use client";

import { MantineProvider } from "@mantine/core";
import { Provider } from "react-redux";
import { store } from "@/store";

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <MantineProvider withGlobalStyles withNormalizeCSS>
        {children}
      </MantineProvider>
    </Provider>
  );
}
