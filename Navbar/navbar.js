(function() {
  const wrapper = document.getElementById('navHudWrapper');
  const navHud = document.getElementById('navHud');

  /* ── active chip from current URL ── */
  const chips = navHud.querySelectorAll('.nav-chip');
  const path = location.pathname.replace(/\/+$/, '') || '/';
  let matched = false;
  chips.forEach(ch => {
    const href = ch.getAttribute('href');
    if (!href) return;
    const norm = href.replace(/\/+$/, '') || '/';
    if (path === norm || path.endsWith(norm)) {
      ch.classList.add('active');
      ch.style.color = '#fff';
      const chipImg = ch.querySelector('img, svg');
      if (chipImg) chipImg.style.filter = 'brightness(0) invert(1)';
      matched = true;
      const parentDrop = ch.closest('.nav-chip-with-drop');
      if (parentDrop) parentDrop.classList.add('active');
    }
  });


  /* ── footer-aware positioning ── */
  function initFooterAware() {
    const footer = document.querySelector('footer') || document.querySelector('.footer1') || document.querySelector('[data-footer]');
    if (!footer) return;

    let navHeight = wrapper.offsetHeight;
    const ro = new ResizeObserver(() => { navHeight = wrapper.offsetHeight; });
    ro.observe(wrapper);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const footerRect = footer.getBoundingClientRect();
          const vh = window.innerHeight;
          const footerVisible = footerRect.top < vh && footerRect.bottom > 0;

          if (footerVisible) {
            const scrollY = window.scrollY || window.pageYOffset;
            const footerTop = footer.getBoundingClientRect().top + scrollY;
            wrapper.classList.add('is-absolute');
            wrapper.style.top = (footerTop - navHeight - 16) + 'px';
            wrapper.style.bottom = 'auto';
          } else {
            wrapper.classList.remove('is-absolute');
            wrapper.style.top = '';
            wrapper.style.bottom = '';
          }
        });
      },
      { threshold: [0, 0.1, 0.5, 0.9] }
    );
    observer.observe(footer);

    /* backup: scroll handler for edge cases */
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const fr = footer.getBoundingClientRect();
          if (fr.top < window.innerHeight && fr.bottom > 0) {
            const scrollY = window.scrollY || window.pageYOffset;
            const footerTop = fr.top + scrollY;
            wrapper.classList.add('is-absolute');
            wrapper.style.top = (footerTop - navHeight - 16) + 'px';
            wrapper.style.bottom = 'auto';
          } else {
            wrapper.classList.remove('is-absolute');
            wrapper.style.top = '';
            wrapper.style.bottom = '';
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── sliding hover indicator for platform group ── */
  const group = navHud.querySelector('.nav-platform-group');
  const indicator = group?.querySelector('.nav-group-indicator');
  if (group && indicator) {
    const groupedChips = group.querySelectorAll('.nav-chip-grouped');
    let leaveTimer = null;

    // Find current platform chip based on URL
    let currentPlatformChip = null;
    groupedChips.forEach(chip => {
      const href = chip.getAttribute('href');
      if (href) {
        const normalizedHref = href.replace('../', '/');
        if (location.pathname.endsWith(href) || location.pathname.endsWith(normalizedHref) || 
            location.pathname.includes(href.replace('../', ''))) {
          currentPlatformChip = chip;
        }
      }
    });

    // Auto-activate indicator on matching page
    if (currentPlatformChip) {
      const platform = currentPlatformChip.getAttribute('data-platform');
      indicator.className = 'nav-group-indicator ' + platform;
      indicator.dataset.pinned = 'true';
      document.fonts.ready.then(() => {
        requestAnimationFrame(() => {
          // Disable transition temporarily so indicator snaps instantly on load
          indicator.style.transition = 'none';
          indicator.style.left = currentPlatformChip.offsetLeft + 'px';
          indicator.style.width = currentPlatformChip.offsetWidth + 'px';
          indicator.style.opacity = '1';
          currentPlatformChip.style.color = '#fff';
          const activeImg = currentPlatformChip.querySelector('img, svg');
          if (activeImg) activeImg.style.filter = 'brightness(0) invert(1)';
          // Re-enable transitions after snap
          requestAnimationFrame(() => {
            indicator.style.transition = '';
          });
        });
      });
    }

    groupedChips.forEach(chip => {
      chip.addEventListener('mouseenter', () => {
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        indicator.dataset.pinned = 'false';
        if (currentPlatformChip) currentPlatformChip.style.color = '';
        if (currentPlatformChip) {
          const activeImg = currentPlatformChip.querySelector('img, svg');
          if (activeImg) activeImg.style.filter = '';
        }
        indicator.style.opacity = '1';
        indicator.style.left = chip.offsetLeft + 'px';
        indicator.style.width = chip.offsetWidth + 'px';
        const platform = chip.getAttribute('data-platform');
        indicator.className = 'nav-group-indicator ' + platform;
      });
    });
    group.addEventListener('mouseleave', () => {
      leaveTimer = setTimeout(() => {
        if (currentPlatformChip) {
          requestAnimationFrame(() => {
            indicator.dataset.pinned = 'true';
            indicator.style.opacity = '1';
            indicator.style.left = currentPlatformChip.offsetLeft + 'px';
            indicator.style.width = currentPlatformChip.offsetWidth + 'px';
            indicator.className = 'nav-group-indicator ' + currentPlatformChip.getAttribute('data-platform');
            currentPlatformChip.style.color = '#fff';
            const activeImg = currentPlatformChip.querySelector('img, svg');
            if (activeImg) activeImg.style.filter = 'brightness(0) invert(1)';
          });
        } else if (indicator.dataset.pinned !== 'true') {
          indicator.style.opacity = '0';
        }
      }, 100);
    });
  }

  /* ── sliding hover indicator for Login+Cart group ── */
  const loginGroup = navHud.querySelector('.nav-login-group');
  const loginIndicator = loginGroup?.querySelector('.nav-login-indicator');
  if (loginGroup && loginIndicator) {
    const loginChips = loginGroup.querySelectorAll('.nav-chip-grouped');
    let leaveTimer = null;

    // Find current login chip based on URL
    let currentLoginChip = null;
    loginChips.forEach(chip => {
      const href = chip.getAttribute('href');
      if (href) {
        const normalizedHref = href.replace('../', '/');
        if (location.pathname.endsWith(href) || location.pathname.endsWith(normalizedHref) || 
            location.pathname.includes(href.replace('../', ''))) {
          currentLoginChip = chip;
        }
      }
    });

    // Auto-activate indicator on Login page
    if (currentLoginChip) {
      loginIndicator.dataset.pinned = 'true';
      document.fonts.ready.then(() => {
        requestAnimationFrame(() => {
          loginIndicator.style.transition = 'none';
          loginIndicator.style.left = currentLoginChip.offsetLeft + 'px';
          loginIndicator.style.width = currentLoginChip.offsetWidth + 'px';
          loginIndicator.style.opacity = '1';
          currentLoginChip.style.color = '#fff';
          const activeLoginImg = currentLoginChip.querySelector('img, svg');
          if (activeLoginImg) activeLoginImg.style.filter = 'brightness(0) invert(1)';
          requestAnimationFrame(() => {
            loginIndicator.style.transition = '';
          });
        });
      });
    }

    loginChips.forEach(chip => {
      chip.addEventListener('mouseenter', () => {
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        loginIndicator.dataset.pinned = 'false';
        if (currentLoginChip) currentLoginChip.style.color = '';
        if (currentLoginChip) {
          const activeLoginImg = currentLoginChip.querySelector('img, svg');
          if (activeLoginImg) activeLoginImg.style.filter = '';
        }
        loginIndicator.style.opacity = '1';
        loginIndicator.style.left = chip.offsetLeft + 'px';
        loginIndicator.style.width = chip.offsetWidth + 'px';
      });
    });
    loginGroup.addEventListener('mouseleave', () => {
      leaveTimer = setTimeout(() => {
        if (currentLoginChip) {
          requestAnimationFrame(() => {
            loginIndicator.dataset.pinned = 'true';
            loginIndicator.style.opacity = '1';
            loginIndicator.style.left = currentLoginChip.offsetLeft + 'px';
            loginIndicator.style.width = currentLoginChip.offsetWidth + 'px';
          currentLoginChip.style.color = '#fff';
          const activeLoginImg = currentLoginChip.querySelector('img, svg');
          if (activeLoginImg) activeLoginImg.style.filter = 'brightness(0) invert(1)';
          });
        } else if (loginIndicator.dataset.pinned !== 'true') {
          loginIndicator.style.opacity = '0';
        }
      }, 100);
    });
  }

  /* ── sliding hover indicator for Soporte dropdown ── */
  const soporteDrop = navHud.querySelector('.chip-dropdown');
  const soporteIndicator = soporteDrop?.querySelector('.chip-dropdown-indicator');
  if (soporteDrop && soporteIndicator) {
    const dropChips = soporteDrop.querySelectorAll('.nav-chip');
    let leaveTimer = null;
    dropChips.forEach(chip => {
      chip.addEventListener('mouseenter', () => {
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        soporteIndicator.style.opacity = '1';
        soporteIndicator.style.top = chip.offsetTop + 'px';
        soporteIndicator.style.height = chip.offsetHeight + 'px';
      });
    });
    soporteDrop.addEventListener('mouseleave', () => {
      leaveTimer = setTimeout(() => {
        soporteIndicator.style.opacity = '0';
      }, 100);
    });
  }

  /* ── search expansion ── */
  const searchWrapper = document.getElementById('navSearchWrapper');
  const searchInput = document.getElementById('navSearchInput');
  const searchBtn = navHud.querySelector('.nav-chip-more');
  const searchIcon = searchBtn?.querySelector('img');
  const originalSearchIconHTML = searchBtn?.querySelector('img')?.outerHTML ?? '';

  function openSearch() {
    navHud.classList.add('search-active');
    searchWrapper.classList.add('active');
    if (searchIcon) {
      searchIcon.outerHTML = '<svg class="search-close-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter:brightness(0)invert(1);width:20px;height:20px"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    }
    setTimeout(() => searchInput?.focus(), 400);
  }

  function closeSearch() {
    navHud.classList.remove('search-active');
    searchWrapper.classList.remove('active');
    const closeIcon = searchBtn?.querySelector('.search-close-icon');
    if (closeIcon) {
      closeIcon.outerHTML = originalSearchIconHTML;
    }
    searchInput.value = '';
  }

  searchBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navHud.classList.contains('search-active')) {
      closeSearch();
    } else {
      openSearch();
    }
  });

  document.addEventListener('click', (e) => {
    if (navHud.classList.contains('search-active') && !navHud.contains(e.target)) {
      closeSearch();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooterAware);
  } else {
    initFooterAware();
  }
})();
