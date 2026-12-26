(() => {
  const earth = document.querySelector(".earth-scene");
  const rocket = document.getElementById("rocket");
  const launchButton = document.getElementById("launchButton");
  const progressBar = document.getElementById("progressBar");
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const scenes = [...document.querySelectorAll("[data-scene]")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let launched = false;

  function beginLaunch() {
    if (launched) {
      document.querySelector("#moon").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }
    launched = true;
    earth.classList.add("launching");
    launchButton.querySelector("span:last-child").innerHTML = "ASCENDING<small>MISSION SEQUENCE INITIATED</small>";
    window.setTimeout(() => {
      document.querySelector("#moon").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }, reducedMotion ? 0 : 1050);
  }

  launchButton.addEventListener("click", beginLaunch);

  // The first page remains still until the visitor scrolls down.
  window.addEventListener("wheel", (event) => {
    if (!launched && window.scrollY < 20 && event.deltaY > 8) beginLaunch();
  }, { passive: true });
  window.addEventListener("touchstart", () => {
    if (!launched && window.scrollY < 20) {
      const onTouchMove = (event) => {
        if (event.touches[0].clientY < window.innerHeight * .8) {
          beginLaunch();
          window.removeEventListener("touchmove", onTouchMove);
        }
      };
      window.addEventListener("touchmove", onTouchMove, { passive: true });
    }
  }, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const current = entry.target.dataset.scene;
      navLinks.forEach((link) => link.classList.toggle("active", link.dataset.nav === current));
    });
  }, { threshold: 0.48 });
  scenes.forEach((scene) => observer.observe(scene));

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = progress + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Direct navigation remains available to visitors who prefer to skip the animation.
  navLinks.forEach((link) => link.addEventListener("click", () => {
    if (link.dataset.nav !== "earth") launched = true;
  }));
})();