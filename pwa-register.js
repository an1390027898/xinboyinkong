(function(){
  "use strict";

  const isSecure = window.isSecureContext || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!("serviceWorker" in navigator) || !isSecure) return;

  window.addEventListener("load", function(){
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .then(function(reg){
        window.__xinboPwa = { ok: true, registration: reg };
        if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
      })
      .catch(function(err){
        window.__xinboPwa = { ok: false, error: String(err && err.message ? err.message : err) };
      });
  });

  window.addEventListener("beforeinstallprompt", function(event){
    event.preventDefault();
    window.__xinboInstallPrompt = event;
    document.documentElement.setAttribute("data-pwa-installable", "1");
  });
})();
