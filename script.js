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
    set(".v-earth", `translate(${-12 * u}vw, ${18 * u}vh) scale(${1 - .75 * u})`);
    set(".v-moon", `scale(${.18 + .95 * u * u})`);
    set(".v-rocket", `translate(${5 * u}vw, ${-4 * u}vh) rotate(${38 * range(u, 0, .12)}deg)`);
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
    const l = still.matches ? 0 : small.matches ? range(q, .7 * T, .98 * T) : range(q, 2.9 * vh, 3.7 * vh);
    const y = -((1 - d) ** 2) * H - l ** 2 * (merged() ? .3 : 1.3) * H;
    const thrust = l > 0 ? Math.min(1, l * 6) : d > 0 ? 1 - range(d, .92, 1) : 0;
    const show = merged() ? range(-track.getBoundingClientRect().top, 3.1 * vh, 3.6 * vh) : 1;
    stageM.style.opacity = show;
    stageM.style.visibility = show ? "visible" : "hidden";
    stageM.style.setProperty("--drop", merged() ? `${l ** 2 * .6 * H}px` : "0px");
    cruise(".to-mars:not(.to-io)", q, vh, 13, 1);
    const mars = $(".mars"), marsStage = $(".mars-stage"), qm = vh - mars.getBoundingClientRect().top;
    const marsShow = merged() ? range(qm, vh, 1.5 * vh) : 1;
    marsStage.style.opacity = marsShow;
    marsStage.style.visibility = marsShow ? "visible" : "hidden";
    cruise(".to-io", qm + .3 * vh, vh, 5, 1);
    const io = $(".iop"), ioStage = $(".io-stage"), qi = vh - io.getBoundingClientRect().top;
    const ioShow = merged() ? range(qi, vh, 1.5 * vh) : 1;
    ioStage.style.opacity = ioShow;
    ioStage.style.visibility = ioShow ? "visible" : "hidden";
    const di = still.matches ? 1 : merged() ? range(qi, 1.3 * vh, 2.2 * vh) : range(vh - $(".io-art").getBoundingClientRect().top, .3 * vh, .95 * vh);
    const li = merged() ? range(qi, 2.5 * vh, 3.2 * vh) : 0;
    $(".io-ship").style.transform = `translateY(${-((1 - di) ** 2 + li ** 2 * .6) * $(".io-art").offsetHeight}px)`;
    $(".io-ship i").style.opacity = li > 0 ? Math.min(1, li * 6) : 1 - range(di, .9, 1);
    const retShow = descent(vh);
    let current = "earth";
    document.querySelectorAll("[data-scene]").forEach((s) => {
      if (s !== section && s.getBoundingClientRect().top <= vh / 2 && (s !== moon || show > .5) && (s !== mars || marsShow > .5) && (s !== io || ioShow > .5) && (s !== ret || retShow > .5)) current = s.dataset.scene;
    });
    links.forEach((a) => a.classList.toggle("active", a.dataset.nav === current));
    $(".lander").style.transform = `translateY(${y}px)`;
    $(".lander i").style.opacity = thrust;
    $(".lander i").style.transform = `scaleY(${thrust * (1 + l)})`;
    $(".dust").style.opacity = thrust * (1 - range(-y, 0, .35 * H));
    $(".dust").style.transform = `scale(${1 + (l || d) * .5})`;
  }

  // The same ship touches down in the distance as Mars scrolls into view.
  function renderMars() {
    const art = $(".mars-art"), vh = innerHeight;
    const d = still.matches ? 1 : merged() ? range(vh - $(".mars").getBoundingClientRect().top, 1.3 * vh, 2.2 * vh) : range(vh - art.getBoundingClientRect().top, .3 * vh, .95 * vh);
    const l = merged() ? range(vh - $(".mars").getBoundingClientRect().top, 2.6 * vh, 3.4 * vh) : 0;
    $(".mars-ship").style.transform = `translateY(${-((1 - d) ** 2 + l ** 2 * .3) * art.offsetHeight}px)`;
    $(".mars-ship i").style.opacity = l > 0 ? Math.min(1, l * 6) : 1 - range(d, .9, 1);
  }

  // Moon-to-Mars cruise, built the same way as the Earth-to-Moon one.
  function cruise(sel, q, vh, x0, s0) {
    const root = $(sel);
    const show = merged() ? range(q, 3.35 * vh, 3.75 * vh) : 0;
    const u = range(q, 3.5 * vh, 5.8 * vh), go = range(u, .6, 1);
    const set = (s, transform) => { root.querySelector(s).style.transform = transform; };
    root.style.opacity = show;
    root.style.visibility = show ? "visible" : "hidden";
    set(".sun", `translate(${-3 * u}vw, ${5 * u}vh) scale(${1 - .35 * u})`);
    set(".v-earth", `translate(${-12 * u}vw, ${18 * u}vh) scale(${1 - .75 * u})`);
    set(".v-moon", `scale(${.15 + u * u})`);
    set(".v-craft", `translate(${x0 - (x0 - 5) * range(u, 0, .2) + 5 * u + 12 * go}vw, ${-4 * u - 4 * go}vh) rotate(${18 * range(u, 0, .15) * (1 - go)}deg) scale(${(s0 + (1 - s0) * range(u, 0, .2)) * (1 - .15 * go)})`);
    const j = root.querySelector(".v-jupiter");
    if (j) j.style.transform = `scale(${.35 + .75 * u})`;
  }

  const landedMars = () => $(".mars").getBoundingClientRect().top + scrollY + (merged() ? 1.3 * innerHeight : 0);

  const landedIo = () => $(".iop").getBoundingClientRect().top + scrollY + (merged() ? 1.3 * innerHeight : 0);

  // Re-entry: space, atmosphere, cloud cover, then splashdown in the Arabian Sea.
  const ret = $(".ret"), retStage = $(".ret-stage");
  function descent(vh) {
    const r = ret.getBoundingClientRect();
    const p = still.matches ? 1 : range(-r.top, 0, r.height - vh);
    const show = merged() ? range(vh - r.top, vh, 1.4 * vh) : 1;
    retStage.style.opacity = show;
    retStage.style.visibility = show ? "visible" : "hidden";
    const set = (q, o, t = "none") => { $(q).style.opacity = o; $(q).style.transform = t; };
    set(".r-space", 1 - range(p, .5, .6));
    set(".r-glow", range(p, .18, .32) * (1 - range(p, .5, .6)));
    set(".r-ship", 1 - range(p, .14, .24), `translate(${-30 * range(p, .12, .26)}vw, ${range(p, 0, .26) * 18}vh) rotate(${-8 + 30 * p}deg)`);
    const drop = range(p, .14, .62);
    set(".r-capsule", range(p, .12, .2) * (1 - range(p, .6, .66)), `translate(${Math.sin(p * 400) * range(p, .22, .3) * (1 - range(p, .44, .52)) * 3}px, ${-8 + 14 * drop}vh) scale(${.7 + .3 * drop})`);
    set(".r-capsule i", range(p, .22, .32) * (1 - range(p, .44, .54)));
    const cloud = range(p, .4, .72);
    set(".r-cloud.one", range(p, .4, .48) * (1 - range(p, .62, .72)), `translateY(${55 - 130 * cloud}vh) scale(1.5)`);
    set(".r-cloud.two", range(p, .44, .54) * (1 - range(p, .64, .74)), `translateY(${90 - 165 * cloud}vh) scale(-2, 1.8)`);
    const fall = range(p, .58, .84);
    set(".r-chutes", range(p, .58, .64), `translateY(${-((1 - fall) ** 1.6) * 62}%)`);
    set(".r-splash", range(p, .82, .86), `scale(${.6 + .4 * range(p, .82, .9)})`);
    $(".r-chutes").classList.toggle("float", p > .86 && !still.matches);
    const done = range(p, .86, .95);
    set(".r-final", done, `translateY(${(1 - done) * 24}px)`);
    $(".r-final").style.visibility = done ? "visible" : "hidden";
    return show;
  }

  const landedReturn = () => ret.getBoundingClientRect().top + scrollY + ret.offsetHeight - innerHeight;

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
    if (!["#moon", "#mars", "#io", "#return"].includes(a.hash)) return;
    e.preventDefault();
    scrollTo({ top: a.hash === "#moon" ? landed() : a.hash === "#mars" ? landedMars() : a.hash === "#io" ? landedIo() : landedReturn(), behavior: "instant" });
  }));

  const links = document.querySelectorAll("[data-nav]");

  addEventListener("scroll", render, { passive: true });
  addEventListener("scroll", renderMoon, { passive: true });
  addEventListener("resize", renderMoon);
  addEventListener("resize", render);
  small.addEventListener("change", place);
  place();
  renderMoon();
  addEventListener("scroll", renderMars, { passive: true });
  addEventListener("resize", renderMars);
  renderMars();
})();
