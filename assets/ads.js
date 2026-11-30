/**
 * Compressaria Centralized AdSense Controller
 * Handles:
 * 1. Loading the AdSense script once per page into <head>
 * 2. Injecting responsive display <ins> units into .ad-slot containers when configured
 * 3. Pushing ad slots safely without duplicate-push crashes
 */
(function () {
  const ADS_CONFIG = {
    clientId: "ca-pub-8373189498356027",
    scriptSrc: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
    // Optional: add AdSense slot IDs here (e.g., "1234567890") once created in AdSense.
    // Leave empty ("") if you want Auto Ads to manage placement automatically.
    slots: {
      "ad-top-banner": "",
      "ad-mid-banner": "",
      "ad-tool-top": "",
      "ad-tool-bottom": "",
      "ad-kb-top": "",
      "ad-pdf-top": "",
      "ad-pdf-bottom": "",
      "ad-video-top": "",
      "ad-video-bottom": "",
      "ad-audio-top": "",
      "ad-audio-bottom": "",
      "ad-text-top": "",
      "ad-text-bottom": ""
    }
  };

  function ensureAdSenseScript() {
    if (!ADS_CONFIG.clientId) return;
    const fullSrc = `${ADS_CONFIG.scriptSrc}?client=${encodeURIComponent(ADS_CONFIG.clientId)}`;
    const existing = document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    if (!existing) {
      const s = document.createElement("script");
      s.async = true;
      s.src = fullSrc;
      s.crossOrigin = "anonymous";
      document.head.appendChild(s);
    }
  }

  function mountManualSlots() {
    const slotElements = document.querySelectorAll(".ad-slot");
    if (!slotElements.length) return;

    slotElements.forEach((el) => {
      if (el.dataset.adMounted === "1") return;
      const slotId = ADS_CONFIG.slots[el.id];
      if (!slotId) return;

      const ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", ADS_CONFIG.clientId);
      ins.setAttribute("data-ad-slot", slotId);
      ins.setAttribute("data-ad-format", "auto");
      ins.setAttribute("data-full-width-responsive", "true");

      el.innerHTML = "";
      el.appendChild(ins);
      el.dataset.adMounted = "1";

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        // AdSense will retry once script finishes loading
      }
    });
  }

  ensureAdSenseScript();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountManualSlots);
  } else {
    mountManualSlots();
  }
})();
