(() => {
  const desktopMotion = matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (location.hostname === "analytics.akogarecafe.com") return;

  const overlay = document.createElement("div");
  const halo = document.createElement("div");
  overlay.className = "cafe-pointer";
  overlay.setAttribute("aria-hidden", "true");
  halo.className = "cafe-pointer-halo";
  overlay.append(halo);
  document.body.append(overlay);

  let frame;
  const hide = () => {
    cancelAnimationFrame(frame);
    halo.classList.remove("is-visible", "is-active");
  };

  const track = (event) => {
    if (event.pointerType === "touch") {
      hide();
      return;
    }

    cancelAnimationFrame(frame);
    const { clientX, clientY, target } = event;
    frame = requestAnimationFrame(() => {
      halo.style.left = `${clientX}px`;
      halo.style.top = `${clientY}px`;
      halo.classList.toggle("is-active", Boolean(target.closest?.("a, button, [role='button']")));
      halo.classList.add("is-visible");
    });
  };

  const update = () => {
    const privatePage = /^\/dashboard(?:\/|$)/i.test(location.pathname) ||
      /^#\/(dashboard|admin)(?:[/?]|$)/i.test(location.hash);
    document.removeEventListener("pointermove", track);
    hide();
    if (desktopMotion.matches && !privatePage) {
      document.addEventListener("pointermove", track, { passive: true });
    }
  };

  desktopMotion.addEventListener("change", update);
  window.addEventListener("hashchange", update);
  window.addEventListener("blur", hide);
  document.documentElement.addEventListener("pointerleave", hide);
  update();
})();
