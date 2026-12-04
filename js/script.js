/* ============================================================
   UltimateMine – Global Scripts
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 0. Dynamic Card Renderer ---------- */
  function renderClientCards() {
    const containers = document.querySelectorAll('[data-render]');
    if (containers.length === 0 || typeof clientDatabase === 'undefined') return;

    // Base path detect karein (index.html ke liye '' aur clients folder ke liye '../')
    const basePath = document.documentElement.getAttribute('data-base') || '';

    containers.forEach(container => {
      const section = container.getAttribute('data-render');
      let clientsToRender = clientDatabase;

      // Filter by section (popular, recent, all)
      if (section !== 'all') {
        clientsToRender = clientDatabase.filter(c => c.section === section || c.section === 'all');
      }

      clientsToRender.forEach(client => {
        const initial = client.name.charAt(0).toUpperCase();
        const platformsHTML = client.platforms.map(p => `<span class="platform-badge">${p}</span>`).join('');
        const platformData = client.platforms.map(p => p.toLowerCase()).join(',');
        const logoPath = `${basePath}assets/clients/${client.logo}`;

        const cardHTML = `
          <article class="client-card" 
                   data-name="${client.name}" 
                   data-description="${client.desc}" 
                   data-edition="${client.edition}" 
                   data-platform="${platformData}" 
                   data-category="${client.category}">
            <div class="client-card-header">
              <div class="client-logo" style="--logo-color:${client.color};">
                <span class="logo-initial">${initial}</span>
                <img src="${logoPath}" alt="${client.name} logo" loading="lazy" onerror="this.remove()" onload="this.previousElementSibling.remove()">
              </div>
              <div class="client-card-title">
                <h3>${client.name}</h3>
                <span class="edition-badge">${client.editionLabel}</span>
              </div>
            </div>
            <p class="client-card-description">${client.desc}</p>
            <div class="client-badges">${platformsHTML}</div>
            <a href="${basePath}clients/${client.id}" class="btn btn-secondary">View Details</a>
          </article>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
      });
    });
  }

  // Render cards immediately
  renderClientCards();

  /* ---------- 1. Mobile navigation ---------- */
  const hamburger = document.querySelector('.hamburger');
  const navMenu   = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active') ? 'true' : 'false');
    });
    navMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      })
    );
  }

  /* ---------- 2. Header search toggle ---------- */
  const searchBtn = document.querySelector('.search-toggle-btn');
  const searchForm = document.querySelector('.header-search-form');

  if (searchBtn && searchForm) {
    searchBtn.addEventListener('click', () => {
      const isHidden = searchForm.hasAttribute('hidden');
      if (isHidden) {
        searchForm.removeAttribute('hidden');
        searchForm.querySelector('input').focus();
        searchBtn.setAttribute('aria-expanded', 'true');
      } else {
        searchForm.setAttribute('hidden', '');
        searchBtn.setAttribute('aria-expanded', 'false');
      }
    });

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchForm.querySelector('input').value.trim();
      if (!q) return;
      const clientSearch = document.getElementById('client-search');
      if (clientSearch) {
        clientSearch.value = q;
        clientSearch.dispatchEvent(new Event('input'));
        clientSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const base = document.documentElement.getAttribute('data-base') || '';
        window.location.href = base + 'clients/?q=' + encodeURIComponent(q);
      }
    });
  }

  /* ---------- 3. Live client search & filters ---------- */
  const searchInput   = document.getElementById('client-search');
  const searchBarWrap = document.querySelector('.search-bar');
  const clearBtn      = document.querySelector('.search-bar .clear-btn');
  const emptyState    = document.querySelector('.empty-state');
  const editionSel    = document.getElementById('filter-edition');
  const platformSel   = document.getElementById('filter-platform');
  const categorySel   = document.getElementById('filter-category');

  function filterClients() {
    const q = (searchInput?.value || '').toLowerCase().trim();
    const edition  = editionSel?.value  || '';
    const platform = platformSel?.value || '';
    const category = categorySel?.value || '';

    const cards = document.querySelectorAll('.client-card[data-name]');
    let visible = 0;

    cards.forEach(card => {
      const name = (card.dataset.name || '').toLowerCase();
      const desc = (card.dataset.description || '').toLowerCase();
      const cEd  = (card.dataset.edition   || '').toLowerCase();
      const cP   = (card.dataset.platform  || '').toLowerCase();
      const cC   = (card.dataset.category  || '').toLowerCase();

      const mQ = !q        || name.includes(q) || desc.includes(q);
      const mE = !edition  || cEd.includes(edition);
      const mP = !platform || cP.includes(platform);
      const mC = !category || cC.includes(category);

      const show = mQ && mE && mP && mC;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    if (emptyState) {
      emptyState.style.display = visible === 0 ? 'block' : 'none';
    }
    if (searchBarWrap) {
      searchBarWrap.classList.toggle('has-value', !!q);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterClients);
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) {
      searchInput.value = params.get('q');
      filterClients();
    }
  }
  [editionSel, platformSel, categorySel].forEach(el => {
    if (el) el.addEventListener('change', filterClients);
  });

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.focus();
      filterClients();
    });
  }

  /* ---------- 4. FAQ accordion ---------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const ans = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('active');

      document.querySelectorAll('.faq-item.active').forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const a = other.querySelector('.faq-answer');
          if (a) a.style.maxHeight = null;
          const q = other.querySelector('.faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('active', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      ans.style.maxHeight = !isOpen ? ans.scrollHeight + 'px' : null;
    });
  });

  /* ---------- 5. Screenshot lightbox ---------- */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');

  if (lightbox && galleryItems.length) {
    const lbImg   = lightbox.querySelector('.lightbox-image');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev  = lightbox.querySelector('.lightbox-prev');
    const lbNext  = lightbox.querySelector('.lightbox-next');
    const lbCap   = lightbox.querySelector('.lightbox-caption');
    let currentIndex = 0;

    const images = galleryItems.map(item => ({
      src: item.dataset.full || item.querySelector('img')?.src || '',
      alt: item.querySelector('img')?.alt || ''
    }));

    function openLightbox(i) {
      if (i < 0) i = images.length - 1;
      if (i >= images.length) i = 0;
      currentIndex = i;
      lbImg.src = images[i].src;
      lbImg.alt = images[i].alt;
      if (lbCap) lbCap.textContent = images[i].alt || `Screenshot ${i + 1} / ${images.length}`;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    galleryItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    lbPrev.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentIndex - 1); });
    lbNext.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentIndex + 1); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
    });
  }

  /* ---------- 6. Back to top ---------- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- 7. Mark active nav link ---------- */
  (function () {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      const clean = href.replace(/\/+$/, '');
      if (path.endsWith(clean) && clean !== '') link.classList.add('active');
      if (path === '/' && (clean === 'index.html' || href === './')) link.classList.add('active');
    });
  })();

})();