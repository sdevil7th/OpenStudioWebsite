import { useEffect } from "react";

function saveData() {
  if (!("connection" in navigator)) return false;
  const connection = navigator.connection;
  if (!connection || typeof connection !== "object") return false;
  return ("saveData" in connection && connection.saveData === true) ||
    ("effectiveType" in connection && ["slow-2g", "2g"].includes(String(connection.effectiveType)));
}

// Only the destination link gets a head start. Ignore scrolling and brief pointer passes.
export function useContentIntent(warm: (path: string) => void) {
  useEffect(() => {
    const main = document.getElementById("sp-main");
    if (!main) return;
    let timer: number | undefined;
    const cancel = () => window.clearTimeout(timer);
    const handle = (event: PointerEvent | FocusEvent) => {
      const link = event.target instanceof Element && event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.origin !== location.origin) return;
      if (event.relatedTarget instanceof Node && link.contains(event.relatedTarget)) return;
      // Touch-down can be the start of a scroll. Only warm on a completed tap.
      if ("pointerType" in event && event.pointerType === "touch" && event.type !== "pointerup") return;
      cancel();
      if (event.type === "pointerout" || event.type === "focusout") return;
      if (saveData()) return;
      if (event.type === "pointerup") warm(link.pathname);
      else timer = window.setTimeout(() => warm(link.pathname), 120);
    };
    const events = ["pointerover", "pointerout", "pointerup", "focusin", "focusout"] as const;
    for (const type of events) main.addEventListener(type, handle);
    return () => {
      cancel();
      for (const type of events) main.removeEventListener(type, handle);
    };
  }, [warm]);
}
