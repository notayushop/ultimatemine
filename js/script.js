/* ==========================================================================
   UltimateMine — script.js
   ========================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var ROOT = body.getAttribute('data-base') || '.';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  /* ======================================================================
     1. TOAST
     ====================================================================== */
  var toastEl = null;
  var toastTimer = null;

  function showToast(message, type) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }

    toastEl.textContent = message;
    toastEl.classList.toggle('is-error', type === 'error');

    toastEl.classList.remove('is-visible');
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* ======================================================================
     2. SIDEBAR
     ====================================================================== */
  var sidebar      = $('#sidebar');
  var overlay      = $('#sidebarOverlay');
  var menuToggle   = $('#menuToggle');
  var sidebarClose = $('#sidebarClose');
  var lastFocused  = null;

  function isSidebarOpen() {
    return !!(sidebar && sidebar.classList.contains('is-open'));
  }

  function openSidebar() {
    if (!sidebar) return;
    lastFocused = document.activeElement;
    sidebar.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    sidebar.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');

    var first = sidebar.querySelector('.nav-item');
    if (first) setTimeout(function () { first.focus(); }, 130);
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    sidebar.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function toggleSidebar() {
    isSidebarOpen() ? closeSidebar() : openSidebar();
  }

  if (menuToggle)   menuToggle.addEventListener('click', toggleSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay)      overlay.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isSidebarOpen()) closeSidebar();
  });

  $$('.sidebar .nav-item').forEach(function (link) {
    link.addEventListener('click', function () {
      if (isSidebarOpen()) closeSidebar();
    });
  });

  /* ======================================================================
     3. ACTIVE NAV
     ====================================================================== */
  var currentPage = body.getAttribute('data-page') || 'home';

  $$('.nav-item').forEach(function (item) {
    var active = item.getAttribute('data-nav') === currentPage;
    item.classList.toggle('is-active', active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });

  /* ======================================================================
     4. HOMEPAGE — CLIENTS FROM JSON + SEARCH
     ====================================================================== */
  var grid         = $('#clientsGrid');
  var loadingEl    = $('#clientsLoading');
  var emptyEl      = $('#clientsEmpty');
  var noResultsEl  = $('#clientsNoResults');
  var noResultsTxt = $('#noResultsQuery');
  var countEl      = $('#clientsCount');

  var clients       = [];
  var currentQuery  = '';
  var clientsLoaded = false;

  function assetPath(value) {
    if (!value) return '';
    var clean = String(value).replace(/^\.?\//, '');
    return ROOT + '/' + clean;
  }

  function createClientCard(client) {
    var card = document.createElement('a');
    card.className = 'client-card';
    card.href = assetPath(client.url);
    card.setAttribute('aria-label', client.name + ' — open client page');

    var media = document.createElement('div');
    media.className = 'client-card-media';

    var img = document.createElement('img');
    img.className = 'client-card-logo';
    img.src = assetPath(client.logo);
    img.alt = client.name + ' logo';
    img.loading = 'lazy';
    img.decoding = 'async';

    img.addEventListener('error', function onError() {
      img.removeEventListener('error', onError);
      var initials = document.createElement('span');
      initials.className = 'client-card-initials';
      initials.textContent = (client.name.trim().charAt(0) || '?').toUpperCase();
      if (img.parentNode) img.parentNode.replaceChild(initials, img);
    });

    media.appendChild(img);

    var name = document.createElement('span');
    name.className = 'client-card-name';
    name.textContent = client.name;

    card.appendChild(media);
    card.appendChild(name);
    return card;
  }

  function renderClients() {
    if (!grid || !clientsLoaded) return;

    var q = currentQuery.trim().toLowerCase();

    var list = clients.filter(function (client) {
      return !q || client.name.toLowerCase().indexOf(q) !== -1;
    });

    grid.innerHTML = '';
    if (loadingEl) loadingEl.hidden = true;

    if (clients.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      if (noResultsEl) noResultsEl.hidden = true;
      if (countEl) countEl.textContent = 'No clients published yet';
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    if (list.length === 0) {
      if (noResultsEl) noResultsEl.hidden = false;
      if (noResultsTxt) noResultsTxt.textContent = currentQuery.trim();
      if (countEl) countEl.textContent = '0 of ' + clients.length + ' clients';
      return;
    }

    if (noResultsEl) noResultsEl.hidden = true;

    if (countEl) {
      countEl.textContent = (list.length === clients.length)
        ? clients.length + (clients.length === 1 ? ' client available' : ' clients available')
        : 'Showing ' + list.length + ' of ' + clients.length + ' clients';
    }

    var frag = document.createDocumentFragment();
    list.forEach(function (client) {
      frag.appendChild(createClientCard(client));
    });
    grid.appendChild(frag);
  }

  function loadClients() {
    if (!grid) return;

    fetch(ROOT + '/data/clients.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        clients = (Array.isArray(data) ? data : []).filter(function (c) {
          return c && typeof c.name === 'string' && c.name.trim() &&
                 typeof c.url === 'string' && c.url.trim();
        });

        clients.sort(function (a, b) {
          return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
        });

        clientsLoaded = true;
        renderClients();
      })
      .catch(function (err) {
        console.error('[UltimateMine] Could not load data/clients.json:', err);
        if (loadingEl) {
          loadingEl.hidden = false;
          loadingEl.textContent = 'Could not load the client list. Please try again later.';
        }
        if (countEl) countEl.textContent = 'Unavailable';
      });
  }

  /* Search (hero search only) */
  function setQuery(value) {
    currentQuery = value;
    $$('.js-search').forEach(function (input) {
      if (input.value !== value) input.value = value;
      var clear = input.parentNode.querySelector('.search-clear');
      if (clear) clear.hidden = (value.length === 0);
    });
    renderClients();
  }

  $$('.js-search').forEach(function (input) {
    var clear = input.parentNode.querySelector('.search-clear');

    input.addEventListener('input', function () {
      currentQuery = input.value;
      if (clear) clear.hidden = (input.value.length === 0);
      renderClients();
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        input.dispatchEvent(new Event('input'));
        return;
      }
      if (e.key === 'Enter' && !grid) {
        e.preventDefault();
        var q = input.value.trim();
        window.location.href = ROOT + '/index.html' + (q ? '?q=' + encodeURIComponent(q) : '') + '#clients';
      }
    });

    if (clear) {
      clear.addEventListener('click', function () {
        input.value = '';
        input.dispatchEvent(new Event('input'));
        input.focus();
      });
    }
  });

  var clearSearchBtn = $('#clearSearchBtn');
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', function () {
      setQuery('');
    });
  }

  if (grid) {
    var params = new URLSearchParams(window.location.search);
    var initial = params.get('q');
    if (initial) {
      currentQuery = initial;
      $$('.js-search').forEach(function (input) {
        input.value = initial;
        var clear = input.parentNode.querySelector('.search-clear');
        if (clear) clear.hidden = (initial.length === 0);
      });
    }
    loadClients();
  }

  /* ======================================================================
     5. DOWNLOAD BUTTON VALIDATION
     ====================================================================== */
  $$('[data-download]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = (link.getAttribute('href') || '').trim();
      if (!href || href === '#' || href === 'javascript:void(0)') {
        e.preventDefault();
        showToast('This download link has not been set yet.', 'error');
      }
    });
  });

  /* ======================================================================
     6. CLIENT PAGE — SHARE + COPY LINK
     ====================================================================== */
  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text)
        .then(function () { return true; })
        .catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  var shareBtn = $('#shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      var url = window.location.href;
      var nameEl = $('#clientName');
      var title = (nameEl ? nameEl.textContent.trim() : document.title) + ' — UltimateMine';
      var text = 'Check out this Minecraft client on UltimateMine.';

      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url })
          .catch(function (err) {
            if (err && err.name === 'AbortError') return;
            copyToClipboard(url).then(function (ok) {
              showToast(ok ? 'Sharing failed — link copied instead.' : 'Sharing is not available.', ok ? undefined : 'error');
            });
          });
      } else {
        copyToClipboard(url).then(function (ok) {
          showToast(ok ? 'Sharing not supported — link copied instead.' : 'Sharing not supported.', ok ? undefined : 'error');
        });
      }
    });
  }

  var copyBtn = $('#copyBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      copyToClipboard(window.location.href).then(function (ok) {
        showToast(ok ? 'Link copied to clipboard.' : 'Could not copy the link.', ok ? undefined : 'error');
      });
    });
  }

  /* ======================================================================
     7. CLIENT PAGE — AUTO ENTRY COUNT + BREADCRUMB + LOGO FALLBACK
     ====================================================================== */
  var versionItems = $$('.version-item');
  var versionCount = $('#versionCount');
  if (versionItems.length && versionCount) {
    versionCount.textContent = versionItems.length + (versionItems.length === 1 ? ' Entry' : ' Entries');
  }

  var clientNameEl = $('#clientName');
  var crumbName = $('#breadcrumbName');
  if (clientNameEl && crumbName) {
    crumbName.textContent = clientNameEl.textContent.trim();
    if (document.title.indexOf('Client Name') !== -1) {
      document.title = clientNameEl.textContent.trim() + ' — UltimateMine';
    }
  }

  var clientLogo = $('#clientLogo');
  if (clientLogo) {
    clientLogo.addEventListener('error', function () {
      var nameEl = $('#clientName');
      var initial = nameEl ? nameEl.textContent.trim().charAt(0).toUpperCase() : '?';
      var ph = document.createElement('div');
      ph.className = 'client-logo-fallback';
      ph.textContent = initial || '?';
      if (clientLogo.parentNode) clientLogo.parentNode.replaceChild(ph, clientLogo);
    });
  }

  /* ======================================================================
     8. HIDE MISSING OPTIONAL IMAGES + FOOTER YEAR
     ====================================================================== */
  $$('img[data-hide-on-error]').forEach(function (img) {
    img.addEventListener('error', function () { img.style.display = 'none'; });
    if (img.complete && img.naturalWidth === 0) img.style.display = 'none';
  });

  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();