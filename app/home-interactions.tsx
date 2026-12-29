"use client";

import { useEffect } from "react";

function setMenu(button: HTMLButtonElement, open: boolean) {
  const menu = button.closest(".mobile_nav");
  button.setAttribute("aria-expanded", String(open));
  menu?.classList.toggle("opened", open);
  menu?.classList.toggle("closed", !open);
}

export function HomeInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const carousel = document.querySelector<HTMLElement>(".metaslider");
    const slides = carousel?.querySelector<HTMLElement>(".slides");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let direction = 1;

    function advance(step: number) {
      if (!slides || !slides.firstElementChild) return;
      const width = slides.firstElementChild.getBoundingClientRect().width;
      slides.scrollBy({ left: width * step, behavior: motion.matches ? "instant" : "smooth" });
    }

    const timer = window.setInterval(() => {
      if (!slides || motion.matches || carousel?.matches(":hover, :focus-within")) return;
      if (slides.scrollLeft >= slides.scrollWidth - slides.clientWidth - 2) direction = -1;
      if (slides.scrollLeft <= 1) direction = 1;
      advance(direction);
    }, 3000);

    carousel?.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      advance(event.key === "ArrowRight" ? 1 : -1);
    }, { signal });

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLButtonElement>("button.mobile_menu_bar");
      if (button) {
        setMenu(button, button.getAttribute("aria-expanded") !== "true");
        return;
      }

      document.querySelectorAll<HTMLButtonElement>(".mobile_menu_bar[aria-expanded=true]").forEach((openButton) => {
        if (!event.target || !(event.target instanceof Element)) return;
        if (!event.target.closest(".mobile_nav") || event.target.closest("a")) setMenu(openButton, false);
      });

      const filter = event.target.closest<HTMLAnchorElement>("[data-category-slug]");
      if (!filter) return;
      event.preventDefault();
      const gallery = filter.closest(".et_pb_filterable_portfolio");
      const category = filter.dataset.categorySlug;
      gallery?.querySelectorAll("[data-category-slug]").forEach((option) => {
        option.classList.toggle("active", option === filter);
        option.setAttribute("aria-pressed", String(option === filter));
      });
      gallery?.querySelectorAll<HTMLElement>(".et_pb_portfolio_item").forEach((project) => {
        project.hidden = category !== "all" && !project.classList.contains("project_category_" + category);
      });
    }, { signal });

    document.addEventListener("keydown", (event) => {
      if (event.key === " " && event.target instanceof HTMLAnchorElement && event.target.matches("[data-category-slug]")) {
        event.preventDefault();
        event.target.click();
      }
      if (event.key !== "Escape") return;
      document.querySelectorAll<HTMLButtonElement>(".mobile_menu_bar[aria-expanded=true]").forEach((button) => {
        setMenu(button, false);
        button.focus();
      });
    }, { signal });

    const frame = document.querySelector<HTMLIFrameElement>("#JotFormIFrame-260903176695061");
    window.addEventListener("message", (event) => {
      if (!frame || event.origin !== "https://form.jotform.com" || event.source !== frame.contentWindow) return;
      if (typeof event.data !== "string") return;
      const match = /^setHeight:(\d+)(?::260903176695061)?$/.exec(event.data);
      if (!match) return;
      const height = Number(match[1]);
      if (height >= 100 && height <= 2500) frame.style.height = height + "px";
    }, { signal });

    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
