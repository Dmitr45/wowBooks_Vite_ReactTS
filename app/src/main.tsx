import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import mainStyle from "./mainStyle.module.scss";
import { ReaderBooks } from "./ReaderBooks";

import { registerSW } from "virtual:pwa-register";
// Register the service worker for PWA functionality
registerSW({
  immediate: true, // Register the service worker immediately
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main className={mainStyle.container}>
      <ReaderBooks linkBook={"/books/Upravlenie_Haosom.epub"} />
    </main>
  </StrictMode>
);
