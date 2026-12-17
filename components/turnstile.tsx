"use client";

import { useEffect, useRef, useState } from "react";

type Widget = {
  render: (target: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

const sitekey = "0x4AAAAAAG0SzmyOQirf3Ic1";
let loading: Promise<Widget> | undefined;
function loadWidget() {
  if (!loading) {
    loading = new Promise<Widget>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => {
        const api = (window as Window & { turnstile?: Widget }).turnstile;
        if (api) resolve(api);
        else reject(new Error("Turnstile"));
      };
      script.onerror = () => { script.remove(); loading = undefined; reject(new Error("Turnstile")); };
      document.head.appendChild(script);
    });
  }
  return loading;
}

export function Turnstile({ action, onToken }: {
  action: "consulta" | "arrepentimiento" | "baja"; onToken: (value: string) => void;
}) {
  const node = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    let cleanup: (() => void) | undefined;
    onToken("");
    const fail = () => { if (active) { onToken(""); setFailed(true); } };
    const timer = window.setTimeout(fail, 18000);
    loadWidget().then(api => {
      if (!active || !node.current) return;
      window.clearTimeout(timer);
      const id = api.render(node.current, {
        sitekey, action, theme: "light", language: "es", size: "flexible",
        appearance: "interaction-only", "response-field": false, "refresh-expired": "auto",
        callback: (value: string) => { if (active) { setFailed(false); onToken(value); } },
        "expired-callback": () => { if (active) onToken(""); },
        "timeout-callback": fail, "error-callback": fail,
      });
      cleanup = () => api.remove(id);
    }).catch(fail);
    return () => { active = false; window.clearTimeout(timer); cleanup?.(); };
  }, [action, attempt, onToken]);
  return <div style={{ gridColumn: "1 / -1", minWidth: 0 }}>
    <div ref={node} />
    {failed && <p role="alert">No pudimos verificar el navegador. <button type="button" onClick={() => {
      setFailed(false); setAttempt(value => value + 1);
    }}>Reintentar</button></p>}
  </div>;
}
