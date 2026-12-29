(() => {
  "use strict";
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const glyph = d => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
  const arrow = glyph("M4 12h16m-7-7 7 7-7 7");
  const chevron = glyph("M9 5l7 7-7 7");
  const chapters = {
    home: ["Home", "M3 10l9-8 9 8v11h-6v-7H9v7H3Z"],
    learn: ["Learn", "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6v15"],
    practice: ["Practice", "M15 4h4v18H5V4h4m0-2h6v4H9ZM8 13l3 3 5-6"],
    games: ["Games", "M7 6h10q3 0 4 5l1 6q0 5-6-1H8q-6 6-6 1l1-6q1-5 4-5ZM6 11h4m-2-2v4m7-1h.2m2-2h.2"],
    companies: ["Company Preparation", "M3 7h18q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1ZM8 7V4h8v3M2 11q10 5 20 0M12 13v3"],
    interview: ["Interview Lab", "M12 2q4 0 4 4v5a4 4 0 1 1-8 0V6q0-4 4-4ZM5 10a7 8 0 0 0 14 0M12 18v4M8 22h8"],
    progress: ["Progress", "M3 3v18h18M8 16v-5m5 5V5m5 11V8"],
    settings: ["Settings", "M10 2h4l.6 2.6 2 1.2 2.6-.7 2 3.5-1.9 2V13l1.9 2.3-2 3.5-2.6-.7-2 1.2L14 22h-4l-.6-2.7-2-1.2-2.6.7-2-3.5L4.7 13v-2.4l-1.9-2 2-3.5 2.6.7 2-1.2ZM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0"]
  };
  const extraIcons = {
    assessment: "M9 3h6v3H9ZM5 5h4m6 0h4v16H5V5Zm4 8 2 2 4-4",
    daily: "M14 2 4 14h7l-1 8 10-12h-7Z",
    trophy: "M7 4h10v5a5 5 0 0 1-10 0V4Zm-3 2h3m10 0h3a2 2 0 0 1 0 4h-3M4 6a2 2 0 0 0 0 4h3m5 4v5m-4 2h8",
    review: "M4 12a8 8 0 1 1 2.3 5.7M4 17v-5h5",
    login: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
  };
  const pathsArtwork = [
    "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 7h8M8 11h.2M12 11h.2M16 11h.2M8 14.5h.2M12 14.5h.2M16 14.5V18M8 18h.2M12 18h.2",
    "M12 5c-1-5-7-3-7 1-3 1-3 4-2 6-2 3-1 6 2 7 1 4 7 4 7-1V5c1-5 7-3 7 1 3 1 3 4 2 6 2 3 1 6-2 7-1 4-7 4-7-1M5 6q0 3 3 3M19 6q0 3-3 3M5 19q0-4 3-4M19 19q0-4-3-4M12 11l-2 1M12 8l2-1",
    "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
    "M17 13a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3ZM17 8h2a3 3 0 0 1 3 3v11l-4-3h-6M7 8h6M7 11h4",
    "M2 4h20v13H2ZM12 17v4M7 21h10M6 8l3 2-3 2m6 1h4",
    "M6 5a3 3 0 1 0 0 .1M6 19a3 3 0 1 0 0 .1M15 12a3 3 0 1 0 0-.1M21 4a2 2 0 1 0 0 .1M21 20a2 2 0 1 0 0 .1M5 7l5 4m-5 6 5-4m4-3 4-5m-4 9 4 5"
  ];
  const brandMark = `<svg class="ev-brand-mark" width="34" height="34" aria-hidden="true" viewBox="0 0 38 38">
    <defs>
      <linearGradient id="ev-logo-face" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b7ef0"/><stop offset="55%" stop-color="#2864d8"/><stop offset="100%" stop-color="#19459e"/></linearGradient>
      <linearGradient id="ev-logo-bevel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9bd2ff"/><stop offset="100%" stop-color="#4e97ee"/></linearGradient>
    </defs>
    <path fill="#0a1c3b" d="M5 7h30l-6 7H13v3.5h14l-6 6h-8v3.5h15l6 7H5Z"/>
    <path fill="url(#ev-logo-face)" d="M2 3h31l-6 7H10v4h15l-6 6h-9v4h16l6 7H2Z"/>
    <path fill="url(#ev-logo-bevel)" d="M2 3l8 7v14l-8 7Z"/>
    <path d="M3 4h28.5M10 14.5h14M10 24.5h15" stroke="#dff1ff" stroke-opacity=".78" stroke-width="1" stroke-linecap="round"/></svg>`;
  const brand = `<a class="ev-brand" href="#home">${brandMark}Evaluatrix</a>`;
  const iconTile = d => `<span class="ev-nav-icon">${glyph(d)}</span>`;
  window.evIcon = name => {
    const path = chapters[name]?.[1] || extraIcons[name] || chapters.home[1];
    return `<span class="ev-nav-icon ev-page-icon" aria-hidden="true">${glyph(path)}</span>`;
  };

  let streakBurstUntil = 0;
  let streakBurstTimer = 0;

  window.renderHeader = (active, streak, name = "Learner", signedIn = false) => {
    const initials = name.trim().split(/\s+/).slice(0,2).map(word=>Array.from(word)[0]).join("").toUpperCase() || "L";
    const avatar = `<span class="ev-avatar">${esc(initials)}</span>`;
    const streakClasses = [
      "ev-streak",
      Number(streak) > 0 ? "is-lit" : "",
      active === "progress" ? "is-burning" : "",
      Date.now() < streakBurstUntil ? "is-flaring" : ""
    ].filter(Boolean).join(" ");
    return `<header class="ev-head">
      <button type="button" class="ev-menu" aria-label="Open navigation" popovertarget="ev-side">${glyph("M3 5h18M3 12h18M3 19h18")}</button>
      <div class="ev-sidebar" id="ev-side" popover>
        <div class="ev-sidehead">${brand}<button type="button" class="ev-menu" aria-label="Close navigation" popovertarget="ev-side" popovertargetaction="hide">${glyph("M5 5l14 14M5 19 19 5")}</button></div>
        <nav aria-label="Main">${Object.entries(chapters).map(([route,[title,icon]]) =>
          `<a href="#${route}" ${route===active?'aria-current="page"':''}>${iconTile(icon)}${title}</a>`).join("")}</nav>
        <a class="ev-profile" href="${signedIn?'#progress':'#login'}">${avatar}<span><bdi>${esc(name)}</bdi><small>${signedIn?'Student profile':'Sign in or create account'}</small></span>${chevron}</a>
      </div>
      ${brand}
      <div class="ev-location">${iconTile(chapters[active]?.[1] || (active==="login"?extraIcons.login:chapters.home[1]))}${esc(chapters[active]?.[0] || (active==="login"?"Sign in":"Home"))}</div>
      <a class="${streakClasses}" href="#progress" aria-label="${esc(streak)} day streak">
        <span class="ev-streak-emblem" aria-hidden="true">
          <span class="ev-streak-aura"></span>
          <svg class="ev-streak-flame" width="22" height="22" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="ev-flame-outer" x1="0.18" y1="0.06" x2="0.85" y2="0.96">
                <stop offset="0%" stop-color="#ffc13b"/>
                <stop offset="46%" stop-color="#ff6d18"/>
                <stop offset="100%" stop-color="#cf3608"/>
              </linearGradient>
              <linearGradient id="ev-flame-rim" x1="0" y1="0" x2="0.6" y2="1">
                <stop offset="0%" stop-color="#fff5cc" stop-opacity=".85"/>
                <stop offset="100%" stop-color="#ffaa33" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="ev-flame-inner" x1="0.4" y1="0" x2="0.6" y2="1">
                <stop offset="0%" stop-color="#fffbe0"/>
                <stop offset="58%" stop-color="#ffd54a"/>
                <stop offset="100%" stop-color="#ff8d1e"/>
              </linearGradient>
            </defs>
            <ellipse class="ev-flame-shadow" cx="16" cy="29.2" rx="7.5" ry="1.8" fill="#d9480f" opacity=".22"/>
            <g class="ev-flame-body">
              <path fill="url(#ev-flame-outer)" d="M16 27C9.5 27 7 22 7.5 16.5C8 11.5 12.5 8.5 15.8 2.5C18.2 6.8 17.4 10.5 19.6 12.2C20.6 10.4 21 8.8 20.8 7.5C24 11.2 25 16.5 24.2 21C23.2 25.2 19.8 27 16 27Z"/>
              <path fill="none" stroke="url(#ev-flame-rim)" stroke-width="1.35" stroke-linecap="round" d="M15.6 3.9C12.7 9 8.9 12 8.5 16.6C8.2 19.9 9.5 22.8 12.2 24.5"/>
              <path class="ev-flame-core" fill="url(#ev-flame-inner)" d="M16 26.2C12.2 26.2 11 23 11.5 19.5C12 16.2 14.8 14.2 16.2 11.2C17.8 14.2 20.4 16.5 20.4 20.5C20.4 24.2 18.4 26.2 16 26.2Z"/>
              <ellipse cx="14.2" cy="18.2" rx="1.1" ry="2.2" transform="rotate(-14 14.2 18.2)" fill="#fffef2" opacity=".7"/>
            </g>
          </svg>
        </span>
        <span class="ev-streak-copy"><strong>${esc(streak)}</strong> <span>day streak</span></span>
      </a>
      <a class="ev-user" href="${signedIn?'#progress':'#login'}" aria-label="${signedIn?'Student profile':'Sign in or create account'}">${signedIn?avatar:'<span class="ev-user-label">Sign in</span>'}</a>
    </header>`;
  };

  if (typeof document !== "undefined") {
    const triggerStreakFlare = () => {
      streakBurstUntil = Date.now() + 1200;
      document.querySelector(".ev-streak")?.classList.add("is-flaring");
      clearTimeout(streakBurstTimer);
      streakBurstTimer = setTimeout(() => {
        streakBurstUntil = 0;
        document.querySelector(".ev-streak")?.classList.remove("is-flaring");
      }, 1200);
    };
    document.addEventListener("click", event => {
      if (event.target.closest(".ev-streak")) triggerStreakFlare();
      event.target.closest("a")?.closest(".ev-sidebar:popover-open")?.hidePopover();
    });
  }

  // Photorealistic 3D Evaluatrix Learning Academy hero visualization + refined 3D learning tablet.
  const campus = `<div class="ev-hero-stage">
    <picture class="ev-hero-media">
      <source srcset="assets/academy-hero.webp" type="image/webp">
      <img class="ev-hero-img" src="assets/academy-hero.jpg" width="1600" height="1000" alt="" decoding="async" fetchpriority="high">
    </picture>
    <span class="ev-hero-ambient" aria-hidden="true"></span>
    <span class="ev-hero-sheen" aria-hidden="true"></span>
    <span class="ev-hero-scrim" aria-hidden="true"></span>
  </div>`;

  const tablet = `<div class="ev-lesson-object" aria-hidden="true">
    <span class="ev-object-shadow"></span>
    <svg class="ev-tablet-svg" viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ev-tab-chassis" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c9d9ee"/><stop offset="50%" stop-color="#7c96bd"/><stop offset="100%" stop-color="#354d73"/>
        </linearGradient>
        <linearGradient id="ev-tab-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#193563"/><stop offset="100%" stop-color="#0c1c38"/>
        </linearGradient>
        <linearGradient id="ev-tab-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".22"/><stop offset="45%" stop-color="#ffffff" stop-opacity=".04"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <!-- Extruded aluminium & navy chassis depth -->
      <path d="M16 49 L76 23 L126 48 L66 77 Z" fill="#0b1830" opacity=".65"/>
      <path d="M16 43 L66 71 L66 76 L16 48 Z" fill="#46628c"/>
      <path d="M66 71 L126 43 L126 48 L66 76 Z" fill="#23385c"/>
      <!-- Chamfered top bezel -->
      <path d="M16 43 L76 17 L126 43 L66 71 Z" fill="url(#ev-tab-chassis)" stroke="#e4efff" stroke-opacity=".55" stroke-width=".8"/>
      <!-- Recessed dark glass screen -->
      <path d="M23 43 L75 20.5 L118 42.8 L66 66.5 Z" fill="url(#ev-tab-screen)" stroke="#4c74b5" stroke-opacity=".5" stroke-width=".7"/>
      <!-- Minimal architectural UI content on glass display -->
      <path d="M40 43 L72 29" stroke="#85b7ff" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".85"/>
      <path d="M47 47 L78 33.5" stroke="#c7defa" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".55"/>
      <path d="M54 51 L74 42.2" stroke="#f2b85c" stroke-width="2" stroke-linecap="round" stroke-opacity=".9"/>
      <path d="M62 55 L92 42" stroke="#537bb8" stroke-width="1.6" stroke-linecap="round" stroke-opacity=".5"/>
      <!-- Specular glass reflection -->
      <path d="M23 43 L75 20.5 L94 30.3 L41 52.8 Z" fill="url(#ev-tab-glass)"/>
    </svg>
  </div>`;

  function pathCard({id,title,total,done},i) {
    const percent = total ? Math.round(100*done/total) : 0;
    return `<a class="ev-path" href="#path/${encodeURIComponent(id)}">
      <span class="ev-icon">${glyph(pathsArtwork[i])}</span>
      <h3>${esc(title)}</h3>${chevron}
      <div>${esc(done)} of ${esc(total)} lessons <strong>${percent}%</strong></div>
      <progress aria-label="${esc(title)}" value="${Number(done)}" max="${Number(total)}"></progress>
    </a>`;
  }
  function challenge(q,answer) {
    const correct = answer === q.correct;
    return `<section class="ev-daily">
      <h2>${glyph("M14 2 4 14h7l-1 8 10-12h-7Z")} Daily challenge</h2>
      <p>${esc(q.prompt)}</p>
      <div class="ev-answers">${q.options.map((opt,i)=>`<button type="button" data-daily="${i}" ${answer==null?'':'disabled class="'+(q.correct===i?'right':answer===i?'wrong':'')+'"'}>
        <span>${"ABCD"[i]}</span>${esc(opt)}${answer!=null&&q.correct===i?" ✓":answer===i?" ×":""}</button>`).join("")}</div>
      <div role="status">${answer==null?'':`<strong>${correct?'Correct!':'Answer: '+esc(q.options[q.correct])}</strong> ${esc((q.steps || q.explanation).join(" "))}`}</div>
    </section>`;
  }
  function summary(title,items,empty,route,action) {
    return `<section class="ev-summary"><h2>${title}</h2>
      ${items.length ? `<ul>${items.slice(0,3).map(item=>`<li>${esc(item)}</li>`).join("")}</ul>` : `<p>${empty}</p>`}
      <a href="#${route}">${action} ${arrow}</a></section>`;
  }

  window.renderHome = ({started,paths,daily,answer,name="Learner",current,stage,recent=[],weak=[],analytics=""}) => `
    <div class="ev-home">
      <div class="ev-welcome"><div>
        <h1>Welcome${started?' back':''}, <bdi>${esc(name)}</bdi></h1>
        <p>${paths.reduce((sum,p)=>sum+p.done,0)} of ${paths.reduce((sum,p)=>sum+p.total,0)} lessons completed across ${paths.length} learning paths</p>
      </div><a href="#assessment">${glyph(chapters.practice[1])} Placement assessment</a></div>
      <div class="ev-grid">
        <section class="ev-hero">
          <div class="ev-hero-copy">
            <div class="ev-label">${glyph(chapters.learn[1])} ${started?'Continue learning':'Your first lesson'}</div>
            <h2>${esc(current||"Percentages & Percentage Change")}</h2>
            <p>${esc(stage||paths[0].title)}</p>
            <a href="#resume">${started?'Resume lesson':'Start learning'} ${arrow}</a>
          </div>
          <div class="ev-scene" aria-hidden="true">
            ${campus}
            ${tablet}
          </div>
        </section>
        ${challenge(daily,answer)}
      </div>
      <section>
        <div class="ev-row"><h2>Learning paths</h2><a href="#learn">All lessons ${arrow}</a></div>
        <div class="ev-paths">${paths.map(pathCard).join("")}</div>
      </section>
      <div class="ev-history">
        ${summary("Recent activity",recent,"Your activity will appear here after you start learning.","progress","View progress")}
        ${summary("Topics to review",weak,"Questions you miss will help identify topics to revisit.",weak.length?"review":"practice",weak.length?"Review mistakes":"Start practice")}
      </div>
      ${analytics}
    </div>`;

  let sceneCleanup = null;
  window.mountHomeScene = root => {
    sceneCleanup?.();
    sceneCleanup = null;
    const hero = root.querySelector(".ev-hero");
    if (!hero) return;

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    let rafId = 0;
    let targetX = 0, targetY = 0;
    let isIntersecting = true;

    const applyParallax = () => {
      rafId = 0;
      hero.style.setProperty("--scene-x", `${(targetX * 8).toFixed(2)}px`);
      hero.style.setProperty("--scene-y", `${(targetY * 6).toFixed(2)}px`);
      hero.style.setProperty("--scene-rx", `${(-targetY * 3.2).toFixed(2)}deg`);
      hero.style.setProperty("--scene-ry", `${(targetX * 3.8).toFixed(2)}deg`);
    };

    const move = event => {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = (event.clientX - rect.left) / rect.width - 0.5;
      targetY = (event.clientY - rect.top) / rect.height - 0.5;
      if (!rafId) rafId = requestAnimationFrame(applyParallax);
    };

    const reset = () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      targetX = 0; targetY = 0;
      hero.style.removeProperty("--scene-x");
      hero.style.removeProperty("--scene-y");
      hero.style.removeProperty("--scene-rx");
      hero.style.removeProperty("--scene-ry");
    };

    const syncVisibility = () => {
      const active = motion.matches && isIntersecting && document.visibilityState !== "hidden";
      hero.classList.toggle("is-scene-visible", active);
      if (!active) reset();
    };

    let observer = null;
    if (motion.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        isIntersecting = Boolean(entries[0]?.isIntersecting);
        syncVisibility();
      }, {threshold: 0.05});
      observer.observe(hero);
    } else if (motion.matches) {
      hero.classList.add("is-scene-visible");
    }

    if (motion.matches && pointer.matches) {
      hero.addEventListener("pointermove", move, {passive: true});
      hero.addEventListener("pointerleave", reset);
    }
    document.addEventListener("visibilitychange", syncVisibility);

    sceneCleanup = () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reset();
      hero.classList.remove("is-scene-visible");
    };
  };
})();
