import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
//import { Header } from "./components/Header/Header";
//import { Footer } from "./components/Footer/Footer.tsx";
import { Test } from "./pages/Test/index.tsx";
import { registerSW } from "virtual:pwa-register";
// Register the service worker for PWA functionality
registerSW({
  immediate: true, // Register the service worker immediately
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <header>{/*<Header />*/}</header>
    <main>
      <Test />
    </main>
    <footer>{/*<Footer />*/}</footer>
  </StrictMode>
);
