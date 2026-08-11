"use client";
import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    // Only register when a real service worker file is actually served.
    // If `/sw.js` is missing (e.g. in dev), registering it is pure downside:
    // a stale controller from a previous build can serve cached HTML that no
    // longer matches the rendered React tree, causing hydration mismatches.
    // In that case, proactively unregister any existing worker instead.
    void (async () => {
      let hasServiceWorkerFile = false;
      try {
        const res = await fetch("/sw.js", { method: "HEAD", cache: "no-store" });
        const type = res.headers.get("content-type") ?? "";
        hasServiceWorkerFile = res.ok && /javascript|ecmascript/i.test(type);
      } catch {
        hasServiceWorkerFile = false;
      }

      if (!hasServiceWorkerFile) {
        const regs = await navigator.serviceWorker.getRegistrations().catch(() => []);
        await Promise.all(regs.map((r) => r.unregister().catch(() => false)));
        return;
      }

      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then((registration) => {
          // Reload once when a new SW takes over (avoids stale bundles)
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing;
            if (!newWorker) return;
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "activated" && navigator.serviceWorker.controller) {
                // Post a message so the SW skips waiting, then reload
                newWorker.postMessage({ type: "SKIP_WAITING" });
                window.location.reload();
              }
            });
          });
        })
        .catch(() => {
          // Registration failure is non-fatal — app works without SW
        });
    })();
  }, []);

  return null;
}
