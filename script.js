/* script.js - Page-specific interactions */
document.addEventListener("DOMContentLoaded", () => {

  /* Category pills */
  document.querySelectorAll(".cat-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      pill.closest(".category-scroll")
          ?.querySelectorAll(".cat-pill")
          .forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      pill.style.transform = "scale(0.95)";
      setTimeout(() => pill.style.transform = "", 150);
    });
  });

  /* Talent/influencer/job card interactions */
  document.querySelectorAll(".talent-card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.querySelector(".talent-name")?.textContent || "this talent";
      window.showToast?.(`Viewing profile of ${name}...`);
    });
  });

  document.querySelectorAll(".influencer-card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.querySelector(".inf-name")?.textContent || "this influencer";
      window.showToast?.(`Opening ${name}'s profile...`);
    });
  });

  document.querySelectorAll(".template-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const title = btn.closest(".template-card")?.querySelector(".template-title")?.textContent;
      window.showToast?.(`Template "${title}" selected!`);
    });
  });

  /* Hero parallax */
  const glows = document.querySelectorAll(".hero-glow");
  if (glows.length) {
    window.addEventListener("mousemove", e => {
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
      glows.forEach((g, i) => {
        const f = (i + 1) * 14;
        g.style.transform = `translate(${dx * f}px,${dy * f}px)`;
      });
    }, { passive: true });
  }

  /* Search shortcut */
  const inp = document.querySelector(".search-bar input");
  if (inp) {
    document.addEventListener("keydown", e => {
      if (e.key === "/" && document.activeElement !== inp) { e.preventDefault(); inp.focus(); }
      if (e.key === "Escape") document.activeElement?.blur();
    });
  }
});
