/* Lógica del sitio: lee el contenido de data.js y lo dibuja en la página.
   Normalmente no necesitas editar este archivo. */
(function () {
  const D = SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Iconos ---------- */
  const ICONS = {
    process: '<path d="M4 20V10l5 3V10l5 3V6h6v14z"/><path d="M15 6V3h3v3"/>',
    study: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/><path d="M8.5 11h5M11 8.5v5"/>',
    optimize: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    lab: '<path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    data: '<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/>',
    training: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
    water: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
    safety: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    pilot: '<path d="M12 3c3 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 2-7 5-9z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M9.5 15L8 20l4-2 4 2-1.5-5"/>',
    network: '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><circle cx="12" cy="10" r="1.6"/><path d="M6.8 7.2l3.8 2M17.2 7.2l-3.8 2M12 11.6v4.2"/>',
    port: '<rect x="3" y="13" width="6" height="4"/><rect x="9" y="13" width="6" height="4"/><rect x="6" y="9" width="6" height="4"/><path d="M17 21V4h4M17 4l-5 5M2 21h20"/>',
    factory: '<path d="M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17z"/><path d="M7 18h2M12 18h2"/>',
    truck: '<path d="M2 6h11v10H2zM13 10h4l4 3.5V16h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  };
  const icon = (k, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.process}</svg>`;

  /* Fondo generado para proyectos sin foto */
  const PALETTES = [["#0F3042", "#368C89"], ["#0b2433", "#AF7014"], ["#123a4f", "#4fa8a4"], ["#0F3042", "#D3922F"], ["#0b2433", "#368C89"], ["#163f52", "#AF7014"]];
  function genBg(i, seed) {
    const [a, b] = PALETTES[i % PALETTES.length];
    const r = (seed * 37) % 360;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><defs><linearGradient id='g' gradientTransform='rotate(${r % 90})'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}' stop-opacity='.55'/></linearGradient></defs><rect width='400' height='500' fill='${a}'/><rect width='400' height='500' fill='url(#g)'/>${Array.from({ length: 7 }, (_, k) => `<path d='M0 ${120 + k * 45 + (seed % 20)} Q 200 ${60 + k * 50} 400 ${150 + k * 40}' stroke='white' stroke-opacity='.${k % 2 ? "12" : "07"}' fill='none' stroke-width='1.2'/>`).join("")}<circle cx='${300 - (seed % 120)}' cy='120' r='70' fill='white' fill-opacity='.06'/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27")}")`;
  }
  const bgFor = (img, i) => (img ? `url("${img}")` : genBg(i, i * 13 + 7));

  /* ---------- Textos simples ---------- */
  const binds = {
    name: D.profile.name, role: D.profile.role, initials: D.profile.initials,
    heroEyebrow: D.hero.eyebrow, heroLead: D.hero.lead, aboutTitle: D.about.title,
  };
  document.querySelectorAll("[data-bind]").forEach(el => { const v = binds[el.dataset.bind]; if (v != null) el.textContent = v; });
  $("#year").textContent = new Date().getFullYear();
  if (D.profile.heroImage) $(".hero-bg").style.setProperty("--hero-image", `url("${D.profile.heroImage}")`);

  /* ---------- Hero rotativo ---------- */
  const rot = $("#hero-rotator"), dots = $("#hero-dots");
  dots.innerHTML = D.hero.headlines.map(() => "<i></i>").join("");
  let hi = 0;
  function showHeadline(i) {
    rot.textContent = D.hero.headlines[i];
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
  }
  showHeadline(0);
  if (D.hero.headlines.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      rot.classList.add("out");
      setTimeout(() => { hi = (hi + 1) % D.hero.headlines.length; showHeadline(hi); rot.classList.remove("out"); }, 500);
    }, 5500);
  }

  /* ---------- Acerca de ---------- */
  $("#about-text").innerHTML = D.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
  $("#skills").innerHTML = D.about.skills.map(s => `<span class="chip">${esc(s)}</span>`).join("");
  $("#quote").textContent = `“${D.about.quote}”`;
  if (D.profile.photo) { const p = $("#portrait"); p.style.backgroundImage = `url("${D.profile.photo}")`; p.classList.add("has-photo"); p.removeAttribute("aria-hidden"); p.setAttribute("role", "img"); p.setAttribute("aria-label", `Fotografía de ${D.profile.name}`); }
  $("#education").innerHTML = (D.about.education || []).map(e => `
    <li><strong>${esc(e.title)}</strong><span>${esc(e.place)} · ${esc(e.years)}</span></li>`).join("")
    + (D.about.languages ? `<li><strong>Idiomas</strong><span>${esc(D.about.languages)}</span></li>` : "");
  const cv = $("#cv-link");
  if (D.profile.cv) cv.href = D.profile.cv; else cv.remove();

  /* ---------- Servicios ---------- */
  $("#services").innerHTML = D.services.map((s, n) => `
    <article class="service reveal${s.image ? " has-img" : ""}">
      ${s.image ? `<div class="service-img" style='background-image:url("${esc(s.image)}")' role="img" aria-label="${esc(s.title)}"></div>` : ""}
      ${icon(s.icon, "service-icon")}
      <h3><span class="service-step">${n + 1}</span>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <h4>Qué recibe el cliente</h4>
      <ul>${s.receives.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <p class="service-pay"><span>Cobro</span> ${esc(s.payment)}</p>
    </article>`).join("");
  $("#use-cases").innerHTML = D.useCases.map(u => `
    <article class="use reveal">${icon(u.icon, "use-icon")}<h4>${esc(u.title)}</h4><p>${esc(u.text)}</p></article>`).join("");

  /* ---------- Proyectos ---------- */
  $("#projects").innerHTML = D.projects.map((p, i) => `
    <button class="project reveal" data-i="${i}" aria-label="Ver proyecto: ${esc(p.title)}">
      <span class="project-img" style='background-image:${bgFor(p.image, i)}'></span>
      <span class="project-info">
        <span class="project-tag">${esc(p.category)}${p.location ? " · " + esc(p.location) : ""}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <span class="project-more">Ver proyecto →</span>
      </span>
    </button>`).join("");
  $("#academic").innerHTML = D.academicProjects.map((p, i) => `
    <button class="academic reveal" data-i="${i}" aria-label="Ver proyecto: ${esc(p.title)}">
      <span class="academic-tag">${esc(p.category)}</span>
      <strong>${esc(p.title)}</strong>
      <span class="academic-place">${esc(p.client)}</span>
    </button>`).join("");
  $("#projects").addEventListener("click", e => {
    const b = e.target.closest(".project"); if (b) openProject(D.projects[+b.dataset.i], +b.dataset.i, "Cliente");
  });
  $("#academic").addEventListener("click", e => {
    const b = e.target.closest(".academic"); if (b) openProject(D.academicProjects[+b.dataset.i], +b.dataset.i, "Institución");
  });
  function openProject(p, i, clientLabel) {
    const facts = [[clientLabel, p.client], ["Ubicación", p.location], ["Año", p.year], ["Rol", p.role]].filter(f => f[1]);
    openModal(`
      <div class="modal-hero" style='background-image:${bgFor(p.image, i)}'></div>
      <div class="modal-content">
        <span class="project-tag" style="color:var(--accent)">${esc(p.category)}</span>
        <h3 id="modal-title">${esc(p.title)}</h3>
        <p>${esc(p.description || p.summary)}</p>
        ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
        ${p.results?.length ? `<h4>Resultados</h4><ul>${p.results.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
        ${p.link ? `<a class="btn btn-dark" href="${esc(p.link)}" target="_blank" rel="noopener">Ver más →</a>` : ""}
      </div>`);
  }

  /* ---------- Cifras (con contador animado) ---------- */
  $("#numbers").innerHTML = D.numbers.map(n => `
    <div class="number reveal">
      <strong><span class="count" data-to="${esc(n.value)}">0</span><em>${esc(n.suffix)}</em></strong>
      <h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>
    </div>`).join("");
  function countUp(el) {
    const to = parseFloat(el.dataset.to); if (isNaN(to)) { el.textContent = el.dataset.to; return; }
    const t0 = performance.now(), dur = 1400;
    const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- Investigación ---------- */
  function renderResearch(q = "") {
    q = q.trim().toLowerCase();
    const list = D.research.filter(r => !q || [r.title, r.venue, r.abstract, r.type, r.authors, r.year].join(" ").toLowerCase().includes(q));
    $("#research").innerHTML = list.length ? list.map(r => `
      <article class="paper">
        <div><span class="paper-year">${esc(r.year)}</span><span class="paper-type">${esc(r.type)}</span></div>
        <div>
          <h3>${esc(r.title)}</h3>
          <p class="meta">${[r.authors && esc(r.authors), r.venue && "<em>" + esc(r.venue) + "</em>"].filter(Boolean).join(" — ")}</p>
          ${r.abstract ? `<p class="abstract">${esc(r.abstract)}</p>` : ""}
        </div>
        ${r.link ? `<a class="paper-link" href="${esc(r.link)}" target="_blank" rel="noopener">Leer →</a>` : "<span></span>"}
      </article>`).join("") : `<p class="empty">No se encontraron resultados para “${esc(q)}”.</p>`;
  }
  renderResearch();
  $("#research-search").addEventListener("input", e => renderResearch(e.target.value));

  /* ---------- YouTube ---------- */
  const yt = D.youtube;
  $("#yt-channel").href = yt.channel;
  if (yt.intro) $("#yt-intro").textContent = yt.intro;
  if (!yt.playlists.length) $("#playlists").remove();
  if (!yt.videos.length) $("#videos").remove();
  $("#teaching").innerHTML = (D.teaching || []).map(t => `
    <article class="course reveal">
      ${t.image ? `<div class="course-img" style='background-image:url("${esc(t.image)}")' role="img" aria-label="${esc(t.title)}"></div>` : ""}
      <span class="tag">${esc(t.years)}</span>
      <h3>${esc(t.title)}</h3>
      <p class="course-place">${esc(t.place)}</p>
      <p>${esc(t.text)}</p>
    </article>`).join("");
  $("#playlists").innerHTML = yt.playlists.map(p => `
    <a class="playlist reveal" href="${esc(p.link || yt.channel)}" target="_blank" rel="noopener">
      <strong>${esc(p.title)}</strong>
      <span><span class="pl-count">${esc(p.count)} videos</span> · Ver en YouTube</span>
    </a>`).join("");
  $("#videos").innerHTML = yt.videos.map((v, i) => `
    <button class="video reveal" data-i="${i}">
      <div class="video-thumb" style='background-image:${v.youtubeId ? `url("https://i.ytimg.com/vi/${esc(v.youtubeId)}/hqdefault.jpg")` : genBg(i + 2, i * 29 + 3)}'>
        <span class="play"></span>
        ${v.duration ? `<span class="video-dur">${esc(v.duration)}</span>` : ""}
      </div>
      <span class="tag">${esc(v.tag)}</span>
      <h3>${esc(v.title)}</h3>
      ${v.text ? `<p>${esc(v.text)}</p>` : ""}
    </button>`).join("");
  $("#videos").addEventListener("click", e => {
    const b = e.target.closest(".video"); if (!b) return;
    const v = yt.videos[+b.dataset.i];
    if (!v.youtubeId) { window.open(yt.channel, "_blank", "noopener"); return; }
    openModal(`<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1&rel=0" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`, true);
  });

  /* ---------- Contacto ---------- */
  const c = D.contact;
  const CI = {
    mail: '<path d="M3 6h18v12H3z"/><path d="M3 6l9 7 9-7"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  };
  const ci = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${CI[k]}</svg>`;
  $("#contact-list").innerHTML = [
    c.email && `<li>${ci("mail")}<a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`,
    c.phone && `<li>${ci("phone")}<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a></li>`,
    c.location && `<li>${ci("pin")}<span>${esc(c.location)}</span></li>`,
  ].filter(Boolean).join("");
  $("#service-select").innerHTML = ["Consulta general", ...D.services.map(s => s.title), "Cursos y certificaciones"].map(s => `<option>${esc(s)}</option>`).join("");
  $("#contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `[${f.get("servicio")}] Contacto de ${f.get("nombre")}`;
    const body = `${f.get("mensaje")}\n\n— ${f.get("nombre")} (${f.get("correo")})`;
    location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const SOC = {
    linkedin: ["LinkedIn", '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/>'],
    youtube: ["YouTube", '<path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>'],
    researchgate: ["ResearchGate", '<text x="3" y="17" font-size="13" font-weight="700" fill="currentColor" font-family="Arial">RG</text>'],
    scholar: ["Google Scholar", '<path fill="currentColor" d="M12 3L1 10h4.5a6.5 6.5 0 0 0 13 0H23zM12 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"/>'],
    github: ["GitHub", '<path fill="currentColor" d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z"/>'],
    orcid: ["ORCID", '<text x="12" y="16.5" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="Arial">iD</text>'],
  };
  $("#socials").innerHTML = Object.entries({ linkedin: c.linkedin, youtube: yt.channel, github: c.github, orcid: c.orcid, researchgate: c.researchgate, scholar: c.scholar })
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${SOC[k][0]}"><svg viewBox="0 0 24 24">${SOC[k][1]}</svg></a>`).join("");

  /* ---------- Modal ---------- */
  const modal = $("#modal"), box = $(".modal-box"), body = $("#modal-body");
  let lastFocus;
  function openModal(html, video = false) {
    lastFocus = document.activeElement;
    body.innerHTML = html; box.classList.toggle("video-mode", video);
    modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal-close").focus();
  }
  function closeModal() { modal.hidden = true; body.innerHTML = ""; document.body.style.overflow = ""; lastFocus?.focus(); }
  modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- Cabecera, menú y animaciones ---------- */
  const header = $(".site-header"), nav = $(".main-nav"), toggle = $(".nav-toggle");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => { const o = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); } });

  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll(".count").forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  const links = [...nav.querySelectorAll('a[href^="#"]:not(.btn)')];
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(a => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
})();
