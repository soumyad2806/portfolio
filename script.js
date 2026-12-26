(() => {
  const $ = (q) => document.querySelector(q);
  const section = $("#earth"), track = $(".track"), stage = $(".stage"), hud = $(".hud"), button = $("#launchButton");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const small = matchMedia("(max-width: 900px), (orientation: portrait)");
  const range = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  let auto = 0;

  function render() {
    const p = still.matches ? 0 : range(-track.getBoundingClientRect().top, 0, track.offsetHeight - stage.offsetHeight);
    const h = stage.offsetHeight, fire = range(p, .03, .16), lift = range(p, .16, .65) ** 2;
    const shake = p > .08 && p < .3 ? Math.sin(p * 900) * 1.5 : 0;
    $(".rocket").style.transform = `translate(${shake}px, ${-lift * .28 * h - range(p, .68, .86) * h}px)`;
    $(".fire").style.opacity = fire;
    $(".fire").style.transform = `scale(${1 + lift * .4}, ${fire * (1 + lift)})`;
    $(".smoke").style.opacity = fire * (1 - range(p, .45, .6));
    $(".smoke").style.transform = `scale(${1 + range(p, .08, .5) * 1.6})`;
    $(".scenery").style.transform = `translateY(${range(p, .22, .7) * h}px)`;
    $(".space").style.opacity = range(p, .35, .68);
    $(".luna").style.opacity = range(p, .8, .97);
    $(".ship").style.opacity = 1 - range(p, .8, .9);
    button.style.opacity = 1 - range(p, .05, .12);
    button.style.visibility = p > .12 ? "hidden" : "visible";
    const fade = small.matches ? 1 : 1 - range(p, .55, .82);
    hud.style.opacity = fade;
    hud.style.visibility = fade ? "visible" : "hidden";
  }

  const moon = $(".moon");
  function renderMoon() {
    const vh = innerHeight, art = $(".moon-art"), H = art.offsetHeight;
    const q = vh - (small.matches ? art : moon).getBoundingClientRect().top, T = vh + H;
    const d = still.matches ? 1 : small.matches ? range(q, .15 * T, .55 * T) : range(q, .4 * vh, 1.6 * vh);
    const l = still.matches ? 0 : small.matches ? range(q, .7 * T, .98 * T) : range(q, 2.2 * vh, 3 * vh);
    const y = -((1 - d) ** 2) * H - l ** 2 * 1.3 * H;
    const thrust = l > 0 ? Math.min(1, l * 6) : d > 0 ? 1 - range(d, .92, 1) : 0;
    $(".lander").style.transform = `translateY(${y}px)`;
    $(".lander i").style.opacity = thrust;
    $(".lander i").style.transform = `scaleY(${thrust * (1 + l)})`;
    $(".dust").style.opacity = thrust * (1 - range(-y, 0, .35 * H));
    $(".dust").style.transform = `scale(${1 + (l || d) * .5})`;
  }

  function place() {
    if (small.matches) section.prepend(hud); else stage.insertBefore(hud, $(".motto"));
    render();
  }

  const stop = () => { cancelAnimationFrame(auto); auto = 0; };
  button.addEventListener("click", () => {
    if (still.matches) return $("#moon").scrollIntoView();
    stop();
    const from = scrollY, to = track.getBoundingClientRect().bottom + scrollY - stage.offsetHeight, start = performance.now();
    const step = (now) => {
      const t = range(now - start, 0, 5000);
      scrollTo({ top: from + (to - from) * t, behavior: "instant" });
      auto = t < 1 ? requestAnimationFrame(step) : 0;
    };
    auto = requestAnimationFrame(step);
  });
  ["wheel", "touchstart", "keydown"].forEach((type) => addEventListener(type, stop, { passive: true }));
  document.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", stop));

  const links = document.querySelectorAll("[data-nav]");
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.dataset.nav === e.target.dataset.scene));
  }), { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll("[data-scene]").forEach((s) => observer.observe(s));

  addEventListener("scroll", render, { passive: true });
  addEventListener("scroll", renderMoon, { passive: true });
  addEventListener("resize", renderMoon);
  addEventListener("resize", render);
  small.addEventListener("change", place);
  place();
  renderMoon();
})();
