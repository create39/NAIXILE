(() => {
  const overlay = document.querySelector("[data-juice-transition]");
  const orb = overlay?.querySelector(".juice-orb");
  if (!overlay || !orb) return;

  let navigating = false;

  document.querySelectorAll("a[data-page-transition]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (navigating) {
        event.preventDefault();
        return;
      }

      if (
        event.defaultPrevented
        || event.button !== 0
        || event.metaKey
        || event.ctrlKey
        || event.shiftKey
        || event.altKey
        || link.hasAttribute("download")
        || (link.target && link.target !== "_self")
        || window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      event.preventDefault();
      navigating = true;
      const destination = link.href;
      const x = event.clientX || window.innerWidth / 2;
      const y = event.clientY || window.innerHeight / 2;
      overlay.dataset.direction = link.dataset.pageTransition;
      overlay.style.setProperty("--origin-x", `${x}px`);
      overlay.style.setProperty("--origin-y", `${y}px`);
      link.setAttribute("aria-busy", "true");
      overlay.classList.add("is-active");

      let completed = false;
      const navigate = () => {
        if (completed) return;
        completed = true;
        window.location.assign(destination);
      };
      const onAnimationEnd = (animationEvent) => {
        if (animationEvent.target !== orb || animationEvent.animationName !== "juice-swell") return;
        window.clearTimeout(fallback);
        navigate();
      };

      const fallback = window.setTimeout(navigate, 1000);
      orb.addEventListener("animationend", onAnimationEnd, { once: true });
    });
  });
})();
