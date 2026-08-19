(() => {
  const siteHeader = document.getElementById('siteHeader');
  const navItems = [...document.querySelectorAll('.nav-item')];
  const membersMenu = document.getElementById('membersMenu');
  const programsMenu = document.getElementById('programsMenu');
  const simpleMenu = document.getElementById('simpleMenu');
  const simpleMenuContent = document.getElementById('simpleMenuContent');
  const desktopSearchTrigger = document.getElementById('desktopSearchTrigger');
  const desktopSearchPanel = document.getElementById('desktopSearchPanel');
  const siteSearch = document.getElementById('siteSearch');
  const popularSearches = document.getElementById('popularSearches');
  const searchResults = document.getElementById('searchResults');
  const allResultsLink = document.getElementById('allResultsLink');
  const searchForm = document.getElementById('searchForm');
  const membershipTypesToggle = document.getElementById('membershipTypesToggle');
  const membershipTypeOptions = document.getElementById('membershipTypeOptions');

  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileSearchTrigger = document.getElementById('mobileSearchTrigger');
  const mobileSearchPanel = document.getElementById('mobileSearchPanel');
  const drawerSearchButton = document.getElementById('drawerSearchButton');
  const mobileSiteSearch = document.getElementById('mobileSiteSearch');
  const mobileSearchForm = document.getElementById('mobileSearchForm');

  const simpleMenus = {
    'why-isg': {
      title: 'Why ISG',
      items: [
        { label: 'Who We Are', icon: 'building' },
        { label: 'Careers', icon: 'briefcase' },
        { label: 'Contact Us', icon: 'mail' }
      ]
    },
    suppliers: {
      title: 'For Suppliers',
      items: [
        { label: 'Member Directory', icon: 'people' },
        { label: 'File Processing', icon: 'upload' },
        { label: 'Submit Invoice', icon: 'document' },
        { label: 'My Account', icon: 'user' }
      ]
    },
    events: {
      title: 'Events',
      items: [
        { label: 'Industry Week', icon: 'calendar' },
        { label: 'More ISG Events', icon: 'star' }
      ]
    },
    insights: {
      title: 'Insights & Updates',
      items: [
        { label: 'News', icon: 'document' },
        { label: 'Insights', icon: 'star' },
        { label: 'Member Updates', icon: 'people' },
        { label: 'Supplier Updates', icon: 'building' }
      ]
    }
  };

  const simpleMenuIcons = {
    building: 'why-isg.svg',
    briefcase: 'careers.svg',
    mail: 'contact-us.svg',
    calendar: 'industry-week.svg',
    star: 'more-events.svg',
    people: 'members-people.svg',
    upload: 'file-processing.svg',
    document: 'member-resources.svg',
    user: 'profile.svg'
  };

  function resetDesktopMenus(except = null) {
    membersMenu.hidden = true;
    programsMenu.hidden = true;
    simpleMenu.hidden = true;
    navItems.forEach(item => {
      if (item !== except) {
        item.classList.remove('active');
        item.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function closeDesktopSearch() {
    desktopSearchPanel.hidden = true;
    desktopSearchTrigger.setAttribute('aria-expanded', 'false');
  }

  function getHeaderZoom() {
    const value = parseFloat(getComputedStyle(siteHeader).zoom);
    return Number.isFinite(value) && value > 0 ? value : 1;
  }

  function positionSimpleMenu(item) {
    const zoom = getHeaderZoom();
    const viewportPadding = 18;
    const headerRect = siteHeader.getBoundingClientRect();
    const anchorRect = item.getBoundingClientRect();
    const menuWidth = 340;
    const viewportWidth = window.innerWidth / zoom;
    let left = (anchorRect.left - headerRect.left) / zoom;
    left = Math.max(viewportPadding, Math.min(left, viewportWidth - menuWidth - viewportPadding));
    simpleMenu.style.left = `${left}px`;
  }

  function positionMegaMenu(item, menu) {
    const zoom = getHeaderZoom();
    const viewportPadding = 18;
    const headerRect = siteHeader.getBoundingClientRect();
    const anchorRect = item.getBoundingClientRect();
    const menuWidth = menu.getBoundingClientRect().width / zoom;
    const viewportWidth = window.innerWidth / zoom;

    // Align the LEFT EDGE of the dropdown with the LEFT EDGE of the hovered tab area.
    let left = (anchorRect.left - headerRect.left) / zoom;
    left = Math.max(viewportPadding, Math.min(left, viewportWidth - menuWidth - viewportPadding));
    menu.style.left = `${left}px`;
  }

  function openDesktopMenu(item, forceOpen = false) {
    const key = item.dataset.menu;
    const alreadyOpen = item.getAttribute('aria-expanded') === 'true';
    resetDesktopMenus(item);
    closeDesktopSearch();

    if (alreadyOpen && !forceOpen) {
      item.classList.remove('active');
      item.setAttribute('aria-expanded', 'false');
      return;
    }

    item.classList.add('active');
    item.setAttribute('aria-expanded', 'true');

    if (key === 'members') {
      membersMenu.hidden = false;
      positionMegaMenu(item, membersMenu);
      return;
    }

    if (key === 'programs') {
      programsMenu.hidden = false;
      positionMegaMenu(item, programsMenu);
      return;
    }

    const config = simpleMenus[key];
    if (!config) return;
    simpleMenuContent.innerHTML = config.items.map(entry => {
      const slug = entry.label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return `
        <a class="small-menu-row" href="#${slug}">
          <span class="small-menu-icon"><img src="${simpleMenuIcons[entry.icon] || ''}" alt="" aria-hidden="true"></span>
          <span class="small-menu-label">${entry.label}</span>
          <span class="small-menu-arrow" aria-hidden="true">›</span>
        </a>`;
    }).join('');
    positionSimpleMenu(item);
    simpleMenu.hidden = false;
  }

  // Desktop navigation: click still works, but hovering now opens each dropdown too.
  let hoverCloseTimer = null;

  function clearHoverCloseTimer() {
    if (hoverCloseTimer) {
      clearTimeout(hoverCloseTimer);
      hoverCloseTimer = null;
    }
  }

  if (membershipTypesToggle && membershipTypeOptions) {
    membershipTypesToggle.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      clearTimeout(hoverCloseTimer);
      const isOpen = membershipTypesToggle.getAttribute('aria-expanded') === 'true';
      membershipTypesToggle.setAttribute('aria-expanded', String(!isOpen));
      membershipTypeOptions.hidden = isOpen;
    });
  }


  function scheduleHoverClose() {
    if (window.innerWidth <= 1400) return;
    clearHoverCloseTimer();
    hoverCloseTimer = setTimeout(() => {
      resetDesktopMenus();
    }, 220);
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      clearHoverCloseTimer();
      openDesktopMenu(item);
    });

    item.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 1400) return;
      clearHoverCloseTimer();
      openDesktopMenu(item, true);
    });

    item.addEventListener('mouseleave', scheduleHoverClose);
  });

  // Keep the dropdown open while the mouse moves from the tab into the menu.
  [membersMenu, programsMenu, simpleMenu].forEach(menu => {
    menu.addEventListener('mouseenter', clearHoverCloseTimer);
    menu.addEventListener('mouseleave', scheduleHoverClose);
  });

  desktopSearchTrigger.addEventListener('click', () => {
    const willOpen = desktopSearchPanel.hidden;
    resetDesktopMenus();
    desktopSearchPanel.hidden = !willOpen;
    desktopSearchTrigger.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) setTimeout(() => siteSearch.focus(), 0);
  });

  function updateSearchResults(value) {
    const term = value.trim();
    const hasTerm = term.length > 0;
    searchResults.hidden = !hasTerm;
    popularSearches.hidden = hasTerm;
    allResultsLink.innerHTML = `View all results for “${term || 'rebates'}” <span aria-hidden="true">→</span>`;
  }

  siteSearch.addEventListener('input', e => updateSearchResults(e.target.value));
  document.querySelectorAll('[data-search-term]').forEach(button => {
    button.addEventListener('click', () => {
      siteSearch.value = button.dataset.searchTerm;
      updateSearchResults(siteSearch.value);
      siteSearch.focus();
    });
  });
  searchForm.addEventListener('submit', e => e.preventDefault());

  function setMobileMenu(open) {
    mobileDrawer.hidden = !open;
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
    mobileMenuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mobileMenuToggle.querySelector('.icon').className = `icon ${open ? 'icon-close' : 'icon-menu'}`;
    if (open) {
      mobileSearchPanel.hidden = true;
      mobileSearchTrigger.setAttribute('aria-expanded', 'false');
    }
  }

  mobileMenuToggle.addEventListener('click', () => setMobileMenu(mobileDrawer.hidden));

  function setMobileSearch(open) {
    mobileSearchPanel.hidden = !open;
    mobileSearchTrigger.setAttribute('aria-expanded', String(open));
    if (open) {
      setMobileMenu(false);
      setTimeout(() => mobileSiteSearch.focus(), 0);
    }
  }

  mobileSearchTrigger.addEventListener('click', () => setMobileSearch(mobileSearchPanel.hidden));
  drawerSearchButton.addEventListener('click', () => setMobileSearch(true));
  mobileSearchForm.addEventListener('submit', e => e.preventDefault());

  document.querySelectorAll('.mobile-nav-heading').forEach(button => {
    button.addEventListener('click', () => {
      const submenu = button.nextElementSibling;
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      submenu.hidden = open;
    });
  });

  siteHeader.addEventListener('mouseleave', () => {
    if (window.innerWidth > 1400) scheduleHoverClose();
  });

  siteHeader.addEventListener('mouseenter', clearHoverCloseTimer);

  document.addEventListener('click', event => {
    if (!siteHeader.contains(event.target)) {
      resetDesktopMenus();
      closeDesktopSearch();
      if (window.innerWidth > 1400) {
        mobileDrawer.hidden = true;
        mobileSearchPanel.hidden = true;
      }
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      resetDesktopMenus();
      closeDesktopSearch();
      setMobileMenu(false);
      setMobileSearch(false);
    }
  });

  function updateStickyState() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 25);
  }
  updateStickyState();
  window.addEventListener('scroll', updateStickyState, { passive: true });

  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-item.active');
    if (active) {
      if (!simpleMenu.hidden && !['members', 'programs'].includes(active.dataset.menu)) {
        positionSimpleMenu(active);
      }
      if (!membersMenu.hidden && active.dataset.menu === 'members') {
        positionMegaMenu(active, membersMenu);
      }
      if (!programsMenu.hidden && active.dataset.menu === 'programs') {
        positionMegaMenu(active, programsMenu);
      }
    }
    if (window.innerWidth > 1400) {
      setMobileMenu(false);
      setMobileSearch(false);
    } else {
      resetDesktopMenus();
      closeDesktopSearch();
    }
  });
})();
