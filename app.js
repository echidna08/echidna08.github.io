/* 사이트 동작 코드 — 내용 수정은 data.js 에서 하세요. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (url) => (url && !url.startsWith("#") ? ' target="_blank" rel="noopener"' : "");

  /* ---------- 임시 이미지: 코드 에디터 창 모양 ---------- */
  const ACCENTS = [
    ["#7aa2f7", "#bb9af7", "#9ece6a"], ["#f7768e", "#ff9e64", "#e0af68"],
    ["#2ac3de", "#73daca", "#b4f9f8"], ["#c0caf5", "#9d7cd8", "#7dcfff"],
    ["#9ece6a", "#e0af68", "#7aa2f7"],
  ];
  function placeholder(seed, label, w = 1280, h = 800) {
    const [a, b, c] = ACCENTS[seed % ACCENTS.length];
    let rnd = seed * 9301 + 49297;
    const r = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
    const pad = w * 0.05, top = h * 0.12, lh = h * 0.055, rows = Math.floor((h - top - pad) / lh);
    let lines = "";
    for (let i = 0; i < rows; i++) {
      let x = pad + (Math.floor(r() * 4) * w * 0.03);
      const parts = 1 + Math.floor(r() * 3);
      for (let p = 0; p < parts && r() > 0.08; p++) {
        const len = w * (0.05 + r() * 0.16);
        const col = [a, b, c, "#565f89"][Math.floor(r() * 4)];
        lines += `<rect x="${x}" y="${top + i * lh}" width="${len}" height="${lh * 0.42}" rx="${lh * 0.2}" fill="${col}" fill-opacity=".85"/>`;
        x += len + w * 0.015;
      }
    }
    const fs = Math.round(Math.min(w, h) / 9);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <rect width="100%" height="100%" fill="#1a1b26"/>
      <rect width="100%" height="${h * 0.075}" fill="#16161e"/>
      <circle cx="${pad * 0.6}" cy="${h * 0.0375}" r="${h * 0.012}" fill="#f7768e"/>
      <circle cx="${pad * 0.6 + h * 0.035}" cy="${h * 0.0375}" r="${h * 0.012}" fill="#e0af68"/>
      <circle cx="${pad * 0.6 + h * 0.07}" cy="${h * 0.0375}" r="${h * 0.012}" fill="#9ece6a"/>
      <g opacity=".55">${lines}</g>
      ${label ? `<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Dosis, sans-serif"
        font-size="${fs}" font-weight="600" letter-spacing="3" fill="#fff" stroke="#1a1b26" stroke-width="${fs * 0.12}" paint-order="stroke">${esc(label)}</text>` : ""}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  const src = (path, seed, label, w, h) => path || placeholder(seed, label, w, h);

  const ytId = (url = "") => (url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1] || "";
  const order = SITE.projectOrder || [];
  const rank = (p) => { const i = order.indexOf(p.id); return i < 0 ? order.length : i; };
  const P = [...SITE.projects].sort((a, b) => rank(a) - rank(b));
  const pIndex = (id) => P.findIndex((p) => p.id === id);
  const thumb = (p) => src(p.image, pIndex(p.id), p.title, 1280, 800);

  /* ---------- 헤더 / 푸터 ---------- */
  document.title = SITE.title;
  const logo = $("#logo");
  if (SITE.logoImage) {
    logo.classList.add("logo--img");
    logo.innerHTML = `<img src="${esc(SITE.logoImage)}" alt="${esc(SITE.title)}">`;
  } else logo.textContent = SITE.logoText;

  const MENU = [["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"]];
  const nav = $("#nav");
  nav.innerHTML = MENU.map(([id, t]) => `<a href="#/${id}" data-id="${id}">${t}</a>`).join("");
  const toggle = $("#menuToggle");
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", nav.classList.toggle("is-open")));

  $("#footerMail").textContent = `e-mail : ${SITE.profile.email}`;
  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
  };
  $("#footerSocial").innerHTML = Object.entries(SITE.social)
    .filter(([k, v]) => v && ICONS[k])
    .map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener" aria-label="${k}">${ICONS[k]}</a>`)
    .join("");

  const toTop = $("#toTop");
  addEventListener("scroll", () => toTop.classList.toggle("is-on", scrollY > 300), { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0 }));

  const chips = (arr, cls = "chip") => arr.map((s) => `<span class="${cls}">${esc(s)}</span>`).join("");

  /* ---------- 홈 ---------- */
  let heroTimer;
  function renderHome() {
    const pr = SITE.profile;
    const intro = pr.intro.map((l) => esc(l).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")).join("<br>");
    const slides = SITE.hero.map((h, i) => {
      const p = P[pIndex(h.project)];
      return { img: h.image || p?.image || placeholder(p ? pIndex(p.id) : i, "", 1600, 700), p, label: h.label || p?.title || "", fit: h.fit, bg: h.bg };
    });
    const timeline = SITE.timeline
      .map(
        (y) => `<section class="credits__year"><h3>${esc(y.year)} -</h3><ul>${y.items
          .map((it) => {
            const t = `<span>${esc(it.text)}</span>`;
            return `<li class="${it.highlight ? "hl" : ""}">${it.url ? `<a href="${esc(it.url)}"${ext(it.url)}>${t}</a>` : t}</li>`;
          })
          .join("")}</ul></section>`
      )
      .join("");

    app.innerHTML = `<div class="page">
      <section class="hero">
        <div class="hero__inner">
          <div class="hero__text">
            <p class="hero__count"><span>Featured</span> <b>01</b> / ${String(slides.length).padStart(2, "0")}</p>
            <div class="hero__caps">${slides
              .map(
                (s, i) => `<div class="hero__cap${i === 0 ? " is-on" : ""}"${i === 0 ? "" : " aria-hidden=\"true\""}>
                  ${s.p ? `<strong>${esc(s.p.title)}</strong><em>${esc(s.p.summary)}</em>
                  <span class="hero__meta">${esc(s.p.category)} · ${esc(s.p.period)}</span>
                  <a class="hero__more" href="#/projects/${s.p.id}"${i === 0 ? "" : " tabindex=\"-1\""}>자세히 보기 <span aria-hidden="true">→</span></a>` : ""}
                </div>`
              )
              .join("")}</div>
            <div class="hero__ctrl">
              <button class="hero__arrow hero__arrow--prev" aria-label="이전">&#8249;</button>
              <div class="hero__dots">${slides.map((_, i) => `<button aria-label="${i + 1}번" class="${i === 0 ? "is-on" : ""}"></button>`).join("")}</div>
              <button class="hero__arrow hero__arrow--next" aria-label="다음">&#8250;</button>
            </div>
          </div>
          <div class="hero__frame">
            <div class="hero__bar" aria-hidden="true"><i></i><i></i><i></i><span class="hero__url">${esc(slides[0].label)}</span></div>
            <div class="hero__screen">${slides
              .map(
                (s, i) => `<a class="hero__slide${i === 0 ? " is-on" : ""}${s.fit === "contain" ? " is-contain" : ""}" ${s.p ? `href="#/projects/${s.p.id}"` : ""} tabindex="-1"${s.bg ? ` style="background:${esc(s.bg)}"` : ""}>
                  <img src="${s.img}" alt="${s.p ? esc(s.p.title) + " 화면" : ""}"${i === 0 ? "" : ' loading="lazy"'} /></a>`
              )
              .join("")}</div>
          </div>
        </div>
      </section>
      <section class="about">
        <div class="profile">
          <h1 class="profile__name">${esc(pr.name)}</h1>
          <p class="profile__role">${esc(pr.role)}</p>
          <ul class="profile__links">${pr.links
            .map((l) => `<li>${esc(l.label)} - <a href="${esc(l.url)}"${ext(l.url)}>${esc(l.url.replace(/^https?:\/\//, ""))}</a></li>`)
            .join("")}</ul>
          <p class="profile__status">${esc(pr.status).replace(/\[(.+?)\]/, "[<b>$1</b>]")}</p>
          <p class="profile__intro">${intro}</p>
          <div class="profile__stack">${chips(pr.stack)}</div>
          <p class="profile__mail">e-mail : <a href="mailto:${esc(pr.email)}">${esc(pr.email)}</a></p>
        </div>
        <div class="credits">${timeline}</div>
      </section></div>`;

    const els = [...app.querySelectorAll(".hero__slide")];
    const caps = [...app.querySelectorAll(".hero__cap")];
    const dots = [...app.querySelectorAll(".hero__dots button")];
    const url = $(".hero__url", app), count = $(".hero__count b", app);
    let cur = 0;
    const restart = () => { clearInterval(heroTimer); heroTimer = setInterval(() => go(cur + 1), 5000); };
    const show = (i, on) => {
      [els[i], caps[i], dots[i]].forEach((el) => el.classList.toggle("is-on", on));
      caps[i].toggleAttribute("aria-hidden", !on);
      const more = caps[i].querySelector(".hero__more");
      if (more) on ? more.removeAttribute("tabindex") : more.setAttribute("tabindex", "-1");
    };
    const go = (n) => {
      show(cur, false);
      cur = (n + els.length) % els.length;
      show(cur, true);
      url.textContent = slides[cur].label;
      count.textContent = String(cur + 1).padStart(2, "0");
      restart();
    };
    $(".hero__arrow--prev", app).onclick = () => go(cur - 1);
    $(".hero__arrow--next", app).onclick = () => go(cur + 1);
    dots.forEach((d, i) => (d.onclick = () => go(i)));
    if (els.length > 1) restart();
  }

  /* ---------- 프로젝트 목록 ---------- */
  let filter = "All";
  function renderProjects() {
    const per = SITE.projectsPerPage || 8;
    let shown = per;
    app.innerHTML = `<div class="page works">
      <h2 class="works__title">Projects</h2>
      <div class="filters">${SITE.projectFilters
        .map((f) => `<button data-f="${esc(f)}" class="${f === filter ? "is-on" : ""}">${esc(f)}</button>`)
        .join("")}</div>
      <div class="cards" id="cards"></div>
      <button class="more" id="more"></button></div>`;
    const cards = $("#cards"), more = $("#more");
    const draw = () => {
      const list = P.filter((p) => filter === "All" || p.category === filter);
      cards.innerHTML = list
        .slice(0, shown)
        .map(
          (p) => `<a class="card" href="#/projects/${p.id}">
            <div class="card__img"><img loading="lazy" src="${thumb(p)}" alt=""><span class="card__view">VIEW</span></div>
            <div class="card__body">
              <p class="card__meta">${esc(p.category)} · ${esc(p.period)}</p>
              <h3 class="card__title">${esc(p.title)}</h3>
              <p class="card__sum">${esc(p.summary)}</p>
              <div class="card__tags">${chips(p.stack, "tag")}</div>
            </div></a>`
        )
        .join("") || `<p class="empty">아직 이 분류의 프로젝트가 없어요.</p>`;
      more.hidden = shown >= list.length;
      more.textContent = `더보기 (${Math.min(shown, list.length)} / ${list.length})`;
    };
    draw();
    more.onclick = () => { shown += per; draw(); };
    $(".filters", app).onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      filter = b.dataset.f; shown = per;
      app.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("is-on", x === b));
      draw();
    };
  }

  /* ---------- 프로젝트 상세 ---------- */
  let lbList = [], lbIdx = 0;
  function renderProject(id) {
    const i = pIndex(id);
    if (i < 0) return renderProjects();
    const p = P[i], prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    const yt = ytId(p.youtube);
    const shots = (p.screenshots || []).map((s, k) => src(s, i + k + 1, "", 1280, 800));
    const btn = (url, label) => (url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : "");
    const sec = (title, body) => (body ? `<section class="detail__sec"><h3>${title}</h3>${body}</section>` : "");

    app.innerHTML = `<div class="page detail">
      <a class="detail__back" href="#/projects">← Projects</a>
      <header class="detail__head">
        <p class="card__meta">${esc(p.category)}</p>
        <h1>${esc(p.title)}</h1>
        <p class="detail__sum">${esc(p.summary)}</p>
        <div class="detail__btns">${btn(p.github, "GitHub")}${btn(p.demo, "Live Demo")}${p.docs ? btn(p.docs.url, esc(p.docs.label)) : ""}</div>
      </header>
      <div class="detail__cover">${
        yt
          ? `<div class="video"><iframe src="https://www.youtube.com/embed/${yt}" title="${esc(p.title)}" allowfullscreen
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`
          : `<img src="${thumb(p)}" alt="${esc(p.title)} 화면">`
      }</div>
      <div class="detail__grid">
        <dl class="detail__meta">
          <dt>기간</dt><dd>${esc(p.period)}</dd>
          <dt>인원</dt><dd>${esc(p.team)}</dd>
          <dt>역할</dt><dd>${esc(p.role)}</dd>
          <dt>기술</dt><dd><div class="card__tags">${chips(p.stack, "tag")}</div></dd>
        </dl>
        <div>
          ${sec("소개", (p.description || []).map((d) => `<p>${esc(d)}</p>`).join(""))}
          ${sec(
            "풀었던 문제",
            p.troubles?.length
              ? p.troubles
                  .map((t) => `<div class="trouble"><p><b>문제</b>${esc(t.problem)}</p>${t.cause ? `<p><b>원인</b>${esc(t.cause)}</p>` : ""}${t.tried ? `<p><b>시도</b>${esc(t.tried)}</p>` : ""}<p><b>해결</b>${esc(t.solution)}</p>${t.why ? `<p><b>이유</b>${esc(t.why)}</p>` : ""}</div>`)
                  .join("")
              : ""
          )}
          ${sec("제가 한 일", p.myWork?.length ? `<ul class="dash">${p.myWork.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : "")}
          ${sec("주요 기능", p.features?.length ? `<ul class="dash">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : "")}
          ${sec("다음 할 일", p.next?.length ? `<ul class="dash">${p.next.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : "")}
          ${sec(
            "지금이라면",
            p.retro?.length
              ? p.retro
                  .map((t) => `<div class="trouble"><p><b>아쉬움</b>${esc(t.problem)}</p><p><b>지금</b>${esc(t.solution)}</p></div>`)
                  .join("")
              : ""
          )}
        </div>
      </div>
      ${shots.length ? `<section class="detail__shots"><h3>Screenshots</h3><div class="shots">${shots
        .map((s, k) => `<button class="shot" data-k="${k}"><img loading="lazy" src="${s}" alt="스크린샷 ${k + 1}"></button>`)
        .join("")}</div></section>` : ""}
      <nav class="detail__nav">
        <a href="#/projects/${prev.id}"><small>PREV</small>${esc(prev.title)}</a>
        <a href="#/projects/${next.id}"><small>NEXT</small>${esc(next.title)}</a>
      </nav></div>`;

    const sh = $(".shots", app);
    if (sh) sh.onclick = (e) => {
      const b = e.target.closest(".shot");
      if (!b) return;
      lbList = shots.map((s, k) => ({ src: s, title: `${p.title} — ${k + 1} / ${shots.length}` }));
      openLb(+b.dataset.k);
    };
  }

  /* ---------- 기술 스택 ---------- */
  function renderSkills() {
    app.innerHTML = `<div class="page works">
      <h2 class="works__title">Skills</h2>
      <div class="skills">${SITE.skills
        .map(
          (g) => `<section class="skills__group"><h3>${esc(g.group)}</h3><ul>${g.items
            .map(
              (s) => `<li><div class="skill__top"><span class="skill__name">${esc(s.name)}</span>
                <span class="dots" aria-label="${s.level} / 5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= s.level ? "on" : ""}"></i>`).join("")}</span></div>
                ${s.note ? `<p class="skill__note">${esc(s.note)}</p>` : ""}</li>`
            )
            .join("")}</ul></section>`
        )
        .join("")}</div></div>`;
  }

  /* ---------- 연락처 ---------- */
  function renderContact() {
    const pr = SITE.profile;
    app.innerHTML = `<div class="page contact">
      <h2>CONTACT</h2>
      <a class="contact__mail" href="mailto:${esc(pr.email)}">${esc(pr.email)}</a>
      <p>채용 · 협업 · 외주 문의는 메일로 편하게 연락 주세요.<br>보통 하루 안에 답장드립니다.</p>
      <div class="contact__links">${pr.links.map((l) => `<a href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a>`).join("")}</div>
    </div>`;
  }

  /* ---------- 라이트박스 ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  function openLb(i) {
    lbIdx = (i + lbList.length) % lbList.length;
    lbImg.src = lbList[lbIdx].src;
    lbImg.alt = lbCap.textContent = lbList[lbIdx].title;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
  lb.addEventListener("click", (e) => {
    const a = e.target.dataset.lb;
    if (a === "close" || e.target === lb) closeLb();
    else if (a === "prev") openLb(lbIdx - 1);
    else if (a === "next") openLb(lbIdx + 1);
  });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(lbIdx - 1);
    if (e.key === "ArrowRight") openLb(lbIdx + 1);
  });

  /* ---------- 페이지 이동 ---------- */
  function route() {
    clearInterval(heroTimer);
    closeLb();
    const [sec, id] = location.hash.replace(/^#\/?/, "").split("/");
    if (sec === "projects") id ? renderProject(decodeURIComponent(id)) : renderProjects();
    else if (sec === "skills") renderSkills();
    else if (sec === "contact") renderContact();
    else renderHome();
    // 페이지마다 탭 제목과 설명을 바꿔 준다 (검색엔진·공유 미리보기용)
    const proj = sec === "projects" && id ? P[pIndex(decodeURIComponent(id))] : null;
    const name = SITE.profile.name;
    const titles = { projects: "Projects", skills: "Skills", contact: "Contact" };
    document.title = proj ? `${proj.title} — ${name} 포트폴리오`
      : titles[sec] ? `${titles[sec]} — ${name} 포트폴리오` : SITE.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.dataset.home ||= desc.content;
      desc.content = proj ? `${proj.title}: ${proj.summary}. ${proj.role} · ${proj.stack.join(", ")}` : desc.dataset.home;
    }
    nav.querySelectorAll("a").forEach((a) => a.classList.toggle("is-active", a.dataset.id === sec));
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    scrollTo({ top: 0, behavior: "instant" });
  }
  addEventListener("hashchange", route);
  route();
})();
