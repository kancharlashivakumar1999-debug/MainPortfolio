import { useEffect } from "react";
import { siteConfig } from "../data";

/**
 * Privacy-friendly analytics loader (cookie-free by default).
 * Stays completely inert when `siteConfig.analytics.provider === "none"`.
 */
export function Analytics() {
  useEffect(() => {
    const { provider, plausibleDomain, umamiWebsiteId, umamiScriptSrc } =
      siteConfig.analytics;

    if (provider === "none") return;

    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-portfolio-analytics="${provider}"]`
    );
    if (existing) return;

    let script: HTMLScriptElement | null = null;

    if (provider === "plausible" && plausibleDomain) {
      script = document.createElement("script");
      script.defer = true;
      script.src = "https://plausible.io/js/script.js";
      script.setAttribute("data-domain", plausibleDomain);
    } else if (provider === "umami" && umamiWebsiteId && umamiScriptSrc) {
      script = document.createElement("script");
      script.defer = true;
      script.src = umamiScriptSrc;
      script.setAttribute("data-website-id", umamiWebsiteId);
    } else if (provider === "vercel") {
      script = document.createElement("script");
      script.defer = true;
      script.src = "/_vercel/insights/script.js";
    }

    if (!script) return;

    script.setAttribute("data-portfolio-analytics", provider);
    document.head.appendChild(script);
  }, []);

  return null;
}
