/**
 * Application entry point.
 *
 * Mounts the React application into the root DOM element and wraps it with
 * the global providers: React strict mode, the Redux store, and the TanStack
 * Query client. Global styles are imported here so they apply to every screen.
 */

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "@/App";
import store from "@/store";
import "./index.css";

/**
 * Render the application. The Redux provider sits outside the query provider,
 * so every component can read both global state and cached server data.
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
    </Provider>
  </React.StrictMode>
);
