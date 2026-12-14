import { useEffect, useRef, useState } from "react";
import type { DocContent } from "@/features/docs/types";

export function useDocSidebar(content: DocContent | null, expanded: boolean) {
  const sidebar = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string>();

  useEffect(() => {
    const article = document.querySelector(".sp-docs-article");
    if (!content || !article) return;
    const headings = article.querySelectorAll<HTMLElement>(".sp-doc-body > h2[id]");
    if (!headings.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // During bootstrap every heading in the hidden app measures at zero.
      // ResizeObserver schedules another update when the article is revealed.
      if (!article.clientHeight) return;
      // Follow the heading at the reading position, even when the URL
      // still points to a link selected earlier. Leave the intro unmarked.
      const line = Math.max(88, Math.min(160, window.innerHeight / 4));
      let low = 0;
      let high = headings.length;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (headings[middle].getBoundingClientRect().top <= line) low = middle + 1;
        else high = middle;
      }
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActiveSection(headings[atEnd ? headings.length - 1 : low - 1]?.id);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(article);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [content]);

  useEffect(() => {
    const panel = sidebar.current;
    if (!expanded || !panel) return;
    const link = panel.querySelector<HTMLElement>(activeSection ? '[aria-current="location"]' : '[aria-current="page"]');
    if (!link) return;

    // Keep the selected link visible without scrolling the article, opening
    // mobile disclosures or displacing a reader who is tabbing through links.
    const resize = new ResizeObserver(() => {
      if (!panel.clientHeight || !link.offsetHeight) return;
      const focused = document.activeElement;
      if (panel.contains(focused) && focused !== link) return;
      const bounds = panel.getBoundingClientRect();
      const item = link.getBoundingClientRect();
      if (item.top < bounds.top) panel.scrollTop += item.top - bounds.top - 20;
      else if (item.bottom > bounds.bottom) panel.scrollTop += item.bottom - bounds.bottom + 20;
    });
    resize.observe(panel);
    resize.observe(link);
    return () => resize.disconnect();
  }, [activeSection, expanded]);

  return { sidebar, activeSection };
}
