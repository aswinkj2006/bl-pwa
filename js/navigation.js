const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: '🏠', href: 'index.html' },
  { id: 'catalogue', label: 'Catalogue', icon: '📦', href: 'catalogue.html' },
  { id: 'impact', label: 'Impact', icon: '🌍', href: 'impact.html' },
  { id: 'support', label: 'Support', icon: '💚', href: 'support.html' },
  { id: 'about', label: 'About', icon: 'ℹ️', href: 'about.html' }
];

function getCurrentPage() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';
  
  if (filename === '' || filename === 'index.html') {
    return 'home';
  }
  
  return filename.replace('.html', '');
}

function createNavigation() {
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  
  const currentPage = getCurrentPage();
  
  NAV_ITEMS.forEach(item => {
    const navItem = document.createElement('a');
    navItem.href = item.href;
    navItem.className = 'nav-item';
    
    if (item.id === currentPage) {
      navItem.classList.add('active');
    }
    
    navItem.innerHTML = `
      <div class="nav-icon">${item.icon}</div>
      <span>${item.label}</span>
    `;
    
    nav.appendChild(navItem);
  });
  
  return nav;
}

function initNavigation() {
  const existingNav = document.querySelector('.bottom-nav');
  if (existingNav) {
    existingNav.remove();
  }
  
  const nav = createNavigation();
  document.body.appendChild(nav);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initNavigation, getCurrentPage, NAV_ITEMS };
}
