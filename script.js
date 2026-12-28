(() => {
  const $ = (q) => document.querySelector(q);
  const section = $("#earth"), track = $(".track"), stage = $(".stage"), hud = $(".hud"), button = $("#launchButton");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const small = matchMedia("(max-width: 900px), (orientation: portrait)");
  const range = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  let auto = 0;

  // Earth-to-Moon cruise: returns how far the voyage has faded in.
  function voyage() {
    if (still.matches) return 0;
    const s = -track.getBoundingClientRect().top, vh = innerHeight;
    const show = range(s, 1.15 * vh, 1.5 * vh), u = range(s, 1.3 * vh, 3.4 * vh);
    const sep = range(u, .3, .55), go = range(u, .6, 1);
    const set = (q, transform, opacity = 1) => { $(q).style.transform = transform; $(q).style.opacity = opacity; };
    $(".voyage").style.opacity = show;
    set(".sun", `translate(${-3 * u}vw, ${5 * u}vh)`);
    set(".iss", `translate(${7 * u}vw, ${2 * u}vh) rotate(${-12 + 8 * u}deg)`);
    set(".sat.one", `translate(${-20 * u}vw, ${-8 * u}vh) rotate(${18 + 25 * u}deg)`);
    set(".sat.two", `translate(${-10 * u}vw, ${7 * u}vh) rotate(${-24 - 15 * u}deg)`);
    set(".v-earth", `translate(${-12 * u}vw, ${18 * u}vh) scale(${1 - .75 * u})`);
    set(".v-moon", `scale(${.18 + .95 * u * u})`);
    set(".v-rocket", `translate(${5 * u}vw, ${-4 * u}vh) rotate(38deg)`);
    set(".v-rocket .low", `translateY(${sep * 45}vh) rotate(${sep * 40}deg)`, 1 - range(u, .45, .6));
    set(".v-rocket .top", `translateY(${-sep * 22}vh) rotate(${-sep * 30}deg)`, 1 - range(u, .38, .52));
    set(".v-rocket i", "none", 1 - range(u, .28, .32));
    set(".v-craft", `translate(${go * 12}vw, ${-go * 10}vh) scale(${.55 + .4 * sep - .7 * go})`, range(u, .36, .46));
    set(".v-craft i", "none", range(u, .55, .65));
    return show;
  }

  function render() {
    const p = still.matches ? 0 : range(-track.getBoundingClientRect().top, 0, 1.4 * innerHeight);
    const h = stage.offsetHeight, fire = range(p, .03, .16), lift = range(p, .16, .65) ** 2;
    const shake = p > .08 && p < .3 ? Math.sin(p * 900) * 1.5 : 0;
    $(".rocket").style.transform = `translate(${shake}px, ${-lift * .28 * h}px)`;
    $(".fire").style.opacity = fire;
    $(".fire").style.transform = `scale(${1 + lift * .4}, ${fire * (1 + lift)})`;
    $(".smoke").style.opacity = fire * (1 - range(p, .45, .6));
    $(".smoke").style.transform = `scale(${1 + range(p, .08, .5) * 1.6})`;
    $(".scenery").style.transform = `translateY(${range(p, .22, .7) * h}px)`;
    $(".space").style.opacity = range(p, .35, .68);
    $(".ship").style.opacity = 1 - voyage();
    button.style.opacity = 1 - range(p, .05, .12);
    button.style.visibility = p > .12 ? "hidden" : "visible";
    const fade = small.matches ? 1 : 1 - range(p, .4, .66);
    hud.style.opacity = fade;
    hud.style.visibility = fade ? "visible" : "hidden";
  }

  const moon = $(".moon"), stageM = $(".moon-stage");
  const merged = () => !small.matches && !still.matches;
  const landed = () => moon.getBoundingClientRect().top + scrollY + (merged() ? 1.6 * innerHeight : 0);
  function renderMoon() {
    const vh = innerHeight, art = $(".moon-art"), H = art.offsetHeight;
    const q = vh - (small.matches ? art : moon).getBoundingClientRect().top, T = vh + H;
    const d = still.matches ? 1 : small.matches ? range(q, .15 * T, .55 * T) : range(q, 1.4 * vh, 2.5 * vh);
    const l = still.matches ? 0 : small.matches ? range(q, .7 * T, .98 * T) : range(q, 2.9 * vh, 3.8 * vh);
    const y = -((1 - d) ** 2) * H - l ** 2 * (merged() ? .3 : 1.3) * H;
    const thrust = l > 0 ? Math.min(1, l * 6) : d > 0 ? 1 - range(d, .92, 1) : 0;
    const show = merged() ? range(-track.getBoundingClientRect().top, 3.1 * vh, 3.6 * vh) : 1;
    stageM.style.opacity = show;
    stageM.style.visibility = show ? "visible" : "hidden";
    stageM.style.setProperty("--drop", merged() ? `${l ** 2 * .6 * H}px` : "0px");
    let current = "earth";
    document.querySelectorAll("[data-scene]").forEach((s) => {
      if (s !== section && s.getBoundingClientRect().top <= vh / 2 && (s !== moon || show > .5)) current = s.dataset.scene;
    });
    links.forEach((a) => a.classList.toggle("active", a.dataset.nav === current));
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
    const from = scrollY, to = small.matches ? track.getBoundingClientRect().bottom + scrollY - stage.offsetHeight : landed(), start = performance.now();
    const step = (now) => {
      const t = range(now - start, 0, 12000);
      scrollTo({ top: from + (to - from) * t, behavior: "instant" });
      auto = t < 1 ? requestAnimationFrame(step) : 0;
    };
    auto = requestAnimationFrame(step);
  });
  ["wheel", "touchstart", "keydown"].forEach((type) => addEventListener(type, stop, { passive: true }));
  document.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", (e) => {
    stop();
    if (a.hash !== "#moon") return;
    e.preventDefault();
    scrollTo({ top: landed(), behavior: "instant" });
  }));

  const links = document.querySelectorAll("[data-nav]");

  addEventListener("scroll", render, { passive: true });
  addEventListener("scroll", renderMoon, { passive: true });
  addEventListener("resize", renderMoon);
  addEventListener("resize", render);
  small.addEventListener("change", place);
  place();
  renderMoon();
})();
