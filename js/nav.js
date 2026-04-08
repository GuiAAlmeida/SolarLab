/**
 * Solar Lab — nav.js
 * Menu profissional com mega-menu dropdown.
 * Injeta HTML + CSS e substitui o menu antigo em todas as páginas.
 */

(function () {
  /* ── ESTRUTURA DE NAVEGAÇÃO ─────────────────────────────── */
  const NAV_GROUPS = [
    {
      label: 'Projeto',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>`,
      links: [
        { href: 'index.html#projeto',      icon: '🏠', label: 'Início',       desc: 'Página principal do projeto' },
        { href: 'index.html#objetivos',    icon: '🎯', label: 'Objetivos',    desc: 'Metas e resultados esperados' },
        { href: 'index.html#metodologia',  icon: '🔬', label: 'Metodologia',  desc: 'Como o projeto foi desenvolvido' },
        { href: 'index.html#equipe',       icon: '👥', label: 'Equipe',       desc: 'Integrantes do projeto' },
      ]
    },
    {
      label: 'Hardware',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
      links: [
        { href: 'componentes.html', icon: '🔧', label: 'Componentes',  desc: 'Catálogo de peças e sensores' },
        { href: 'manual.html',      icon: '📋', label: 'Ligações',     desc: 'Diagrama e pinagem dos módulos' },
        { href: 'firmware.html',    icon: '💾', label: 'Firmware',     desc: 'Código do ESP-32' },
      ]
    },
    {
      label: 'Dados',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/></svg>`,
      links: [
        { href: 'banco.html', icon: '🗄️', label: 'Banco de Dados', desc: 'DER, dicionário e estrutura SQL' },
      ]
    },
    {
      label: 'Jogo',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M12 12h.01M17 12h.01M7 12h.01"/></svg>`,
      links: [
        { href: 'jogo.html',  icon: '🎮', label: 'Como Jogar', desc: 'Instruções e mecânicas do jogo' },
        { href: 'quest.html', icon: '🕹️', label: 'Jogar',      desc: 'Iniciar o Solar Lab Quest' },
      ]
    },
    {
      label: 'Loja',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`,
      links: [
        { href: 'loja.html',     icon: '🛒', label: 'Produtos',  desc: 'Componentes disponíveis' },
        { href: 'carrinho.html', icon: '🛍️', label: 'Carrinho',  desc: 'Seu carrinho de compras' },
      ]
    },
  ];

  const AUTH_LINK = { href: 'auth.html', label: 'Entrar', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` };
  const CART_LINK = { href: 'carrinho.html' };

  /* ── CSS ────────────────────────────────────────────────── */
  const CSS = `
  /* ============================================================
     SOLAR LAB — NOVO MENU PROFISSIONAL
  ============================================================ */

  /* Reset old drawer */
  .nav-drawer, .nav-overlay { display: none !important; }
  .menu-toggle { display: none !important; }

  /* Navbar base */
  .navbar {
    position: sticky;
    top: 0;
    z-index: 1000;
    height: var(--navbar-h, 70px);
    background: rgba(255,255,255,0.97);
    border-bottom: 1px solid var(--border, #E4E8EE);
    box-shadow: 0 2px 16px rgba(26,58,82,.07);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: box-shadow 0.3s;
  }
  .navbar.scrolled { box-shadow: 0 4px 28px rgba(26,58,82,.13); }

  .navbar-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--navbar-h, 70px);
    gap: 1rem;
  }

  /* Logo */
  .logo {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text, #1A3A52);
    font-family: var(--font-display, serif);
    flex-shrink: 0;
    z-index: 1001;
  }
  .logo img { height: 36px; width: auto; object-fit: contain; }
  .logo span span { color: var(--primary, #FF9500); }

  /* ── DESKTOP NAV ── */
  .sl-nav {
    display: flex;
    align-items: center;
    gap: 0.15rem;
    flex: 1;
    justify-content: center;
  }

  .sl-nav-item {
    position: relative;
  }

  .sl-nav-btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.85rem;
    border-radius: 8px;
    font-family: var(--font-body, serif);
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--text, #1A3A52);
    cursor: pointer;
    border: none;
    background: none;
    transition: all 0.2s;
    white-space: nowrap;
    letter-spacing: 0.01em;
  }
  .sl-nav-btn svg { width: 15px; height: 15px; opacity: 0.6; flex-shrink: 0; }
  .sl-nav-btn .sl-chevron {
    width: 12px; height: 12px; opacity: 0.45;
    transition: transform 0.25s;
    flex-shrink: 0;
  }
  .sl-nav-btn:hover,
  .sl-nav-item.open .sl-nav-btn {
    color: var(--primary, #FF9500);
    background: var(--primary-light, #FFF3E0);
  }
  .sl-nav-item.open .sl-nav-btn .sl-chevron { transform: rotate(180deg); }
  .sl-nav-item.active > .sl-nav-btn {
    color: var(--primary, #FF9500);
    background: var(--primary-light, #FFF3E0);
  }

  /* Dropdown */
  .sl-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%) translateY(-6px);
    background: #fff;
    border: 1px solid var(--border, #E4E8EE);
    border-radius: 14px;
    box-shadow: 0 16px 48px rgba(26,58,82,.14);
    padding: 0.6rem;
    min-width: 230px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
    z-index: 2000;
  }
  .sl-nav-item.open .sl-dropdown {
    opacity: 1;
    pointer-events: all;
    transform: translateX(-50%) translateY(0);
  }

  /* Arrow tip */
  .sl-dropdown::before {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 12px; height: 12px;
    background: #fff;
    border-left: 1px solid var(--border, #E4E8EE);
    border-top: 1px solid var(--border, #E4E8EE);
    border-radius: 3px 0 0 0;
    rotate: 45deg;
  }

  .sl-dropdown a {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.65rem 0.85rem;
    border-radius: 9px;
    text-decoration: none;
    color: var(--text, #1A3A52);
    transition: all 0.18s;
  }
  .sl-dropdown a:hover,
  .sl-dropdown a.active {
    background: var(--primary-light, #FFF3E0);
    color: var(--primary, #FF9500);
  }
  .sl-dropdown-icon {
    font-size: 1.1rem;
    width: 28px; height: 28px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .sl-dropdown-text { display: flex; flex-direction: column; gap: 0.05rem; }
  .sl-dropdown-label {
    font-size: 0.88rem;
    font-weight: 600;
    line-height: 1.2;
  }
  .sl-dropdown-desc {
    font-size: 0.73rem;
    color: var(--text-muted, #90A4AE);
    line-height: 1.3;
  }

  /* Auth button */
  .sl-auth-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1.1rem;
    background: var(--primary, #FF9500);
    color: #fff !important;
    border-radius: 8px;
    font-size: 0.88rem;
    font-weight: 700;
    text-decoration: none;
    flex-shrink: 0;
    transition: all 0.2s;
    font-family: var(--font-body, serif);
    letter-spacing: 0.01em;
  }
  .sl-auth-btn svg { width: 15px; height: 15px; }
  .sl-auth-btn:hover {
    background: var(--primary-dark, #E07800);
    color: #fff !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(255,149,0,.35);
  }

  /* Search bar */
  .sl-search-wrap {
    display: flex;
    align-items: center;
    background: var(--light-bg, #F8F9FA);
    border: 1.5px solid var(--border, #E4E8EE);
    border-radius: 8px;
    overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s;
    flex-shrink: 0;
    width: 200px;
  }
  .sl-search-wrap:focus-within {
    border-color: var(--primary, #FF9500);
    box-shadow: 0 0 0 3px rgba(255,149,0,.12);
    background: #fff;
  }
  .sl-search-input {
    border: none;
    background: transparent;
    padding: 0.45rem 0.75rem;
    font-size: 0.85rem;
    font-family: var(--font-body, serif);
    color: var(--text, #1A3A52);
    width: 100%;
    outline: none;
  }
  .sl-search-input::placeholder { color: var(--text-muted, #90A4AE); }
  .sl-search-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.45rem 0.65rem;
    color: var(--text-muted, #90A4AE);
    display: flex; align-items: center;
    transition: color 0.2s;
    flex-shrink: 0;
  }
  .sl-search-btn:hover { color: var(--primary, #FF9500); }
  .sl-search-btn svg { width: 15px; height: 15px; }

  /* Cart button */
  .sl-cart-btn {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px; height: 40px;
    border-radius: 8px;
    background: var(--light-bg, #F8F9FA);
    border: 1.5px solid var(--border, #E4E8EE);
    color: var(--text, #1A3A52);
    text-decoration: none;
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .sl-cart-btn svg { width: 18px; height: 18px; }
  .sl-cart-btn:hover {
    background: var(--primary-light, #FFF3E0);
    border-color: var(--primary, #FF9500);
    color: var(--primary, #FF9500);
  }
  .sl-cart-badge {
    position: absolute;
    top: -6px; right: -6px;
    background: var(--primary, #FF9500);
    color: #fff;
    font-size: 0.65rem;
    font-weight: 800;
    width: 18px; height: 18px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    border: 2px solid #fff;
    font-family: sans-serif;
    line-height: 1;
    opacity: 0;
    transform: scale(0.6);
    transition: all 0.2s;
  }
  .sl-cart-badge.visible {
    opacity: 1;
    transform: scale(1);
  }

  /* ── HAMBURGER (mobile) ── */
  .sl-hamburger {
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 42px; height: 42px;
    border-radius: 8px;
    background: var(--light-bg, #F8F9FA);
    gap: 5px;
    cursor: pointer;
    border: none;
    z-index: 2001;
    transition: background 0.2s;
    flex-shrink: 0;
  }
  .sl-hamburger:hover { background: var(--primary-light, #FFF3E0); }
  .sl-hamburger span {
    display: block;
    width: 21px; height: 2px;
    background: var(--text, #1A3A52);
    border-radius: 2px;
    transition: all 0.28s cubic-bezier(.4,0,.2,1);
    transform-origin: center;
  }
  .sl-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .sl-hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .sl-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  /* ── MOBILE PANEL ── */
  .sl-mobile-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(26,58,82,.5);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    z-index: 1998;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s;
  }
  .sl-mobile-backdrop.open { opacity: 1; pointer-events: all; }

  .sl-mobile-panel {
    position: fixed;
    top: 0; right: 0; bottom: 0;
    width: min(340px, 90vw);
    background: #fff;
    z-index: 1999;
    display: flex;
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.35s cubic-bezier(.4,0,.2,1);
    box-shadow: -8px 0 40px rgba(26,58,82,.15);
    overflow-y: auto;
    overflow-x: hidden;
  }
  .sl-mobile-panel.open { transform: translateX(0); }

  .sl-mobile-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 1.4rem;
    border-bottom: 1px solid var(--border, #E4E8EE);
    position: sticky;
    top: 0;
    background: #fff;
    z-index: 1;
  }
  .sl-mobile-logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text, #1A3A52);
    font-family: var(--font-display, serif);
    text-decoration: none;
  }
  .sl-mobile-logo img { height: 30px; }
  .sl-mobile-logo span span { color: var(--primary, #FF9500); }

  .sl-mobile-close {
    width: 36px; height: 36px;
    border-radius: 8px;
    background: var(--light-bg, #F8F9FA);
    border: none;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    color: var(--text, #1A3A52);
    transition: background 0.2s;
    font-size: 1.2rem;
  }
  .sl-mobile-close:hover { background: var(--primary-light, #FFF3E0); }

  .sl-mobile-body { padding: 1rem 1rem 2rem; flex: 1; }

  .sl-mobile-group { margin-bottom: 0.5rem; }

  .sl-mobile-group-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 0.8rem;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--text-muted, #90A4AE);
    margin-bottom: 0.2rem;
  }
  .sl-mobile-group-label svg { width: 14px; height: 14px; }

  .sl-mobile-link {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 0.85rem;
    border-radius: 9px;
    text-decoration: none;
    color: var(--text, #1A3A52);
    font-size: 0.9rem;
    font-weight: 600;
    transition: all 0.18s;
    font-family: var(--font-body, serif);
  }
  .sl-mobile-link:hover,
  .sl-mobile-link.active {
    background: var(--primary-light, #FFF3E0);
    color: var(--primary, #FF9500);
  }
  .sl-mobile-link-icon { font-size: 1rem; width: 22px; text-align: center; flex-shrink: 0; }

  .sl-mobile-sep {
    height: 1px;
    background: var(--border, #E4E8EE);
    margin: 0.75rem 0.5rem;
  }

  .sl-mobile-auth {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.85rem 1rem;
    background: var(--primary, #FF9500);
    color: #fff;
    border-radius: 10px;
    text-decoration: none;
    font-weight: 700;
    font-size: 0.92rem;
    margin: 0.5rem 0;
    justify-content: center;
    transition: all 0.2s;
    font-family: var(--font-body, serif);
  }
  .sl-mobile-auth svg { width: 16px; height: 16px; }
  .sl-mobile-auth:hover { background: var(--primary-dark, #E07800); color: #fff; }

  .sl-mobile-footer {
    padding: 1rem 1.4rem;
    border-top: 1px solid var(--border, #E4E8EE);
    font-size: 0.75rem;
    color: var(--text-muted, #90A4AE);
    text-align: center;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .sl-nav { display: none; }
    .sl-auth-btn.desktop-only { display: none; }
    .sl-search-wrap.desktop-only { display: none; }
    .sl-hamburger { display: flex; }
  }
  @media (min-width: 901px) {
    .sl-hamburger { display: none !important; }
    .sl-mobile-panel, .sl-mobile-backdrop { display: none !important; }
  }
  @media (max-width: 1100px) {
    .sl-search-wrap { width: 150px; }
  }
  `;

  /* ── HELPERS ────────────────────────────────────────────── */
  function chevronSVG() {
    return `<svg class="sl-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>`;
  }

  function currentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
  }

  function isActive(href) {
    const page = currentPage();
    const base = href.split('#')[0].split('/').pop();
    return base === page;
  }

  function groupIsActive(links) {
    return links.some(l => isActive(l.href));
  }

  /* ── BUILD DESKTOP NAV ───────────────────────────────────── */
  function buildDesktopNav() {
    const nav = document.createElement('nav');
    nav.className = 'sl-nav';

    NAV_GROUPS.forEach(group => {
      const item = document.createElement('div');
      item.className = 'sl-nav-item' + (groupIsActive(group.links) ? ' active' : '');

      const btn = document.createElement('button');
      btn.className = 'sl-nav-btn';
      btn.innerHTML = group.icon + `<span>${group.label}</span>` + chevronSVG();
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', 'false');

      const dropdown = document.createElement('div');
      dropdown.className = 'sl-dropdown';
      dropdown.setAttribute('role', 'menu');

      group.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.href;
        a.className = isActive(link.href) ? 'active' : '';
        a.setAttribute('role', 'menuitem');
        a.innerHTML = `
          <span class="sl-dropdown-icon">${link.icon}</span>
          <span class="sl-dropdown-text">
            <span class="sl-dropdown-label">${link.label}</span>
            <span class="sl-dropdown-desc">${link.desc}</span>
          </span>`;
        dropdown.appendChild(a);
      });

      item.appendChild(btn);
      item.appendChild(dropdown);
      nav.appendChild(item);

      /* Toggle on click */
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains('open');
        closeAllDropdowns();
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    /* Close on outside click */
    document.addEventListener('click', closeAllDropdowns);

    return nav;
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.sl-nav-item.open').forEach(el => {
      el.classList.remove('open');
      const btn = el.querySelector('.sl-nav-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  /* ── BUILD MOBILE PANEL ──────────────────────────────────── */
  function buildMobilePanel() {
    const backdrop = document.createElement('div');
    backdrop.className = 'sl-mobile-backdrop';
    backdrop.id = 'slMobileBackdrop';

    const panel = document.createElement('div');
    panel.className = 'sl-mobile-panel';
    panel.id = 'slMobilePanel';

    // Header
    const logoSrc = document.querySelector('.logo img')?.src || 'midia/solar.png';
    panel.innerHTML = `
      <div class="sl-mobile-header">
        <a href="index.html" class="sl-mobile-logo">
          <img src="${logoSrc}" alt="Solar Lab">
          <span>Solar<span>Lab</span></span>
        </a>
        <button class="sl-mobile-close" id="slMobileClose" aria-label="Fechar menu">✕</button>
      </div>
      <div class="sl-mobile-body" id="slMobileBody"></div>
      <div class="sl-mobile-footer">Solar Lab © 2026 · IFSP Bauru</div>`;

    const body = panel.querySelector('#slMobileBody');

    NAV_GROUPS.forEach((group, i) => {
      const groupEl = document.createElement('div');
      groupEl.className = 'sl-mobile-group';

      const labelEl = document.createElement('div');
      labelEl.className = 'sl-mobile-group-label';
      labelEl.innerHTML = group.icon + `<span>${group.label}</span>`;
      groupEl.appendChild(labelEl);

      group.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.href;
        a.className = 'sl-mobile-link' + (isActive(link.href) ? ' active' : '');
        a.innerHTML = `<span class="sl-mobile-link-icon">${link.icon}</span><span>${link.label}</span>`;
        a.addEventListener('click', closePanel);
        groupEl.appendChild(a);
      });

      body.appendChild(groupEl);

      if (i < NAV_GROUPS.length - 1) {
        const sep = document.createElement('div');
        sep.className = 'sl-mobile-sep';
        body.appendChild(sep);
      }
    });

    // Auth link
    const sep2 = document.createElement('div');
    sep2.className = 'sl-mobile-sep';
    body.appendChild(sep2);

    const authA = document.createElement('a');
    authA.href = AUTH_LINK.href;
    authA.className = 'sl-mobile-auth';
    authA.innerHTML = AUTH_LINK.icon + `<span>${AUTH_LINK.label}</span>`;
    authA.addEventListener('click', closePanel);
    body.appendChild(authA);

    document.body.appendChild(backdrop);
    document.body.appendChild(panel);

    backdrop.addEventListener('click', closePanel);
    panel.querySelector('#slMobileClose').addEventListener('click', closePanel);

    return { backdrop, panel };
  }

  function openPanel() {
    document.getElementById('slMobilePanel')?.classList.add('open');
    document.getElementById('slMobileBackdrop')?.classList.add('open');
    document.getElementById('slHamburger')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closePanel() {
    document.getElementById('slMobilePanel')?.classList.remove('open');
    document.getElementById('slMobileBackdrop')?.classList.remove('open');
    document.getElementById('slHamburger')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── INJECT INTO PAGE ────────────────────────────────────── */
  function inject() {
    // Inject CSS
    const styleEl = document.createElement('style');
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);

    // Find .navbar-content
    const navbarContent = document.querySelector('.navbar-content');
    if (!navbarContent) return;

    // Build desktop nav
    const desktopNav = buildDesktopNav();

    // Build search bar
    const searchWrap = document.createElement('div');
    searchWrap.className = 'sl-search-wrap desktop-only';
    searchWrap.innerHTML = `
      <input class="sl-search-input" id="slSearchInput" type="text" placeholder="Buscar componentes..." aria-label="Buscar">
      <button class="sl-search-btn" id="slSearchBtn" aria-label="Pesquisar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </button>`;

    // Build cart button
    const cartBtn = document.createElement('a');
    cartBtn.href = CART_LINK.href;
    cartBtn.className = 'sl-cart-btn';
    cartBtn.id = 'slCartBtn';
    cartBtn.setAttribute('aria-label', 'Carrinho de compras');
    cartBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
      <span class="sl-cart-badge" id="slCartBadge">0</span>`;

    // Build auth button (desktop)
    const authBtn = document.createElement('a');
    authBtn.href = AUTH_LINK.href;
    authBtn.className = 'sl-auth-btn desktop-only';
    authBtn.innerHTML = AUTH_LINK.icon + `<span>${AUTH_LINK.label}</span>`;
    if (isActive(AUTH_LINK.href)) authBtn.style.background = 'var(--primary-dark, #E07800)';

    // Build hamburger
    const hamburger = document.createElement('button');
    hamburger.className = 'sl-hamburger';
    hamburger.id = 'slHamburger';
    hamburger.setAttribute('aria-label', 'Abrir menu');
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    hamburger.addEventListener('click', openPanel);

    // Remove old hamburger / toggle
    const oldToggle = navbarContent.querySelector('.menu-toggle');
    if (oldToggle) oldToggle.remove();

    // Insert into navbar — busca e carrinho só na loja e carrinho
    const lojaPages = ['loja.html', 'carrinho.html'];
    const emLoja = lojaPages.includes(currentPage());

    navbarContent.appendChild(desktopNav);
    if (emLoja) {
      navbarContent.appendChild(searchWrap);
      navbarContent.appendChild(cartBtn);
    }
    navbarContent.appendChild(authBtn);
    navbarContent.appendChild(hamburger);

    // Build mobile panel
    buildMobilePanel();

    // Search functionality — redirect to loja.html with query
    const searchInput = document.getElementById('slSearchInput');
    const searchBtnEl = document.getElementById('slSearchBtn');
    function doSearch() {
      const q = searchInput ? searchInput.value.trim() : '';
      if (q) window.location.href = 'loja.html?busca=' + encodeURIComponent(q);
    }
    if (searchBtnEl) searchBtnEl.addEventListener('click', doSearch);
    if (searchInput) searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') doSearch();
    });

    // Cart badge — read from localStorage
    function updateCartBadge() {
      try {
        const cart = JSON.parse(localStorage.getItem('solarlab_cart') || '[]');
        const total = cart.reduce(function(s, i) { return s + (i.quantidade || 1); }, 0);
        const badge = document.getElementById('slCartBadge');
        if (badge) {
          badge.textContent = total > 99 ? '99+' : total;
          if (total > 0) badge.classList.add('visible');
          else badge.classList.remove('visible');
        }
      } catch(e) {}
    }
    updateCartBadge();
    window.addEventListener('storage', updateCartBadge);
    // Also update badge when loja.js fires (same tab)
    document.addEventListener('cartUpdated', updateCartBadge);

    // Navbar scroll shadow
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ── INIT ─────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }

})();
