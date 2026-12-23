"use client";

import { useEffect, useState } from "react";
import "./analytics-consent.css";

const ID = "G-K2DPKGZL15";
const KEY = "levitan-analytics-consent-v1";
const SCRIPT_ID = "levitan-google-analytics";
type Choice = "granted" | "denied";
type AnalyticsWindow = Window & Record<string, unknown> & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function startAnalytics() {
  if (!["www.levitan-engineering.co.il", "levitan-engineering.co.il"].includes(location.hostname)) return;
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${ID}`] = false;
  w.dataLayer ||= [];
  if (!w.gtag) {
    // Match Google's gtag queue format: the arguments object, not an array.
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    w.gtag("consent", "update", { analytics_storage: "granted" });
    w.gtag("js", new Date());
    w.gtag("config", ID, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 90 * 24 * 60 * 60,
      cookie_update: false,
    });
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(script);
  } else {
    w.gtag("consent", "update", { analytics_storage: "granted" });
  }
}

function stopAnalytics() {
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${ID}`] = true;
  w.gtag?.("consent", "update", {
    analytics_storage: "denied", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  // Delete the site's GA cookies, including those scoped to the parent domain.
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`;
      if (location.hostname.endsWith("levitan-engineering.co.il")) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=levitan-engineering.co.il`;
      }
    }
  }
}

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(KEY); } catch { /* no persistent storage */ }
    if (stored === "granted") {
      setChoice("granted");
      startAnalytics();
    } else if (stored === "denied") {
      setChoice("denied");
    }
    setReady(true);
  }, []);

  function choose(next: Choice) {
    let persisted = false;
    try { localStorage.setItem(KEY, next); persisted = true; } catch { /* session only */ }
    if (next === "granted" && choice !== "granted") startAnalytics();
    if (next === "denied" && choice === "granted") stopAnalytics();
    setChoice(next);
    setSettings(false);
    // Reload to remove the third-party script entirely after withdrawing permission.
    if (next === "denied" && choice === "granted" && persisted) location.reload();
  }

  return <>
    <div className="analytics-preferences">
      <button type="button" aria-expanded={ready && (settings || !choice)} onClick={() => setSettings(true)}>העדפות פרטיות ומדידה</button>
    </div>
    {ready && (!choice || settings) && (
      <aside className="analytics-consent" aria-label="העדפות מדידה באתר">
        <strong>מדידת שימוש באתר</strong>
        <p>בהסכמתך נשתמש ב־Google Analytics למדידת ביקורים ושימוש באתר ולשיפור השירות. אין חובה להסכים. <a href="/privacy/">מידע על פרטיות</a>.</p>
        <div className="analytics-consent-actions">
          <button type="button" onClick={() => choose("denied")}>לא לאפשר</button>
          <button type="button" onClick={() => choose("granted")}>לאפשר מדידה</button>
        </div>
      </aside>
    )}
  </>;
}
