(() => {
  const main = document.querySelector("main");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!main || motionPreference.matches || !("IntersectionObserver" in window)) return;

  const sections = Array.from(main.children).filter((element) => element.tagName === "SECTION");
  const productCards = Array.from(main.querySelectorAll(".product-card"));
  const connectors = Array.from(main.querySelectorAll(".step-connector"));
  const connectorDots = connectors
    .map((connector) => connector.querySelector(".connector-dot"))
    .filter(Boolean);
  const revealTargets = [...sections, ...productCards, ...connectorDots];

  if (!revealTargets.length) return;

  sections.forEach((element) => element.classList.add("scroll-reveal"));

  productCards.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
  });

  connectors.forEach((element) => element.classList.add("scroll-reveal"));
  connectorDots.forEach((element) => {
    element.classList.add("scroll-reveal");
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      entry.target.closest(".step-connector")?.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px"
  });

  document.documentElement.classList.add("has-scroll-reveal");
  revealTargets.forEach((element) => observer.observe(element));
})();
