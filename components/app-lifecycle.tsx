"use client";

import { useEffect } from "react";

export function AppLifecycle() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const registration = navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
    const checkForUpdate = () => {
      if (!document.hidden && navigator.onLine) {
        void registration.then(worker => worker.update()).catch(() => {});
      }
    };
    // Registration can be disabled in private browsing. The site works without it.
    void registration.catch(() => {});
    document.addEventListener("visibilitychange", checkForUpdate);
    window.addEventListener("online", checkForUpdate);
    return () => {
      document.removeEventListener("visibilitychange", checkForUpdate);
      window.removeEventListener("online", checkForUpdate);
    };
  }, []);
  return null;
}
