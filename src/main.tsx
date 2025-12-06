import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";

import AuthProvider from "./context/AuthProvider.tsx";
import MeshProvider from "./context/MeshProvider.tsx";
import PlayerProvider from "./context/PlayerProvider.tsx";

import App from "./App.tsx";
import Root from "./Pages/Root.tsx";
import Auth from "./Pages/Auth.tsx";

import "./fonts/cabinet-grotesk/cabinet-grotesk.css";
import "./fonts/satoshi/satoshi.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MeshProvider>
      <AuthProvider>
        <PlayerProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Root />}>
                <Route index element={<App />} />
                <Route path="auth" element={<Auth />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </PlayerProvider>
      </AuthProvider>
    </MeshProvider>
  </StrictMode>
);
