/* ================================================
   SIDEBAR.JS - Comportamiento del menú lateral
   y renderizado dinámico de la navegación
   ================================================ */

const Sidebar = {

  /* Determina si la página está en /pages/ o en raíz */
  _isRoot() {
    return !window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  },

  /* Prefijo de ruta para assets y páginas */
  _prefix() {
    return this._isRoot() ? '' : '../';
  },

  /* Genera el HTML completo de la sidebar */
  _html(activePage) {
    const p = this._prefix();
    const nav = [
      { label: null,       section: 'Principal' },
      { page: 'dashboard.html', href: `${p}dashboard.html`, icon: 'dashboard', text: 'Dashboard' },
      { label: null,       section: 'Gestión' },
      { page: 'cuartos.html',   href: `${p}pages/cuartos.html`,   icon: 'door_open',     text: 'Cuartos'    },
      { page: 'inquilinos.html',href: `${p}pages/inquilinos.html`,icon: 'group',         text: 'Inquilinos' },
      { page: 'cobros.html',    href: `${p}pages/cobros.html`,    icon: 'payments',      text: 'Cobros'     },
      { page: 'llaves.html',    href: `${p}pages/llaves.html`,    icon: 'vpn_key',       text: 'Llaves'     },
      { label: null,       section: 'Almacén' },
      { page: 'almacen.html',   href: `${p}pages/almacen.html`,   icon: 'inventory_2',   text: 'Inventario',
        badge: Utils.bajosStock().length || null },
      { label: null,       section: 'Sistema' },
      { page: 'notif.html',     href: '#',                         icon: 'notifications', text: 'Notificaciones' },
      { page: 'login.html',     href: `${p}pages/login.html`,     icon: 'logout',        text: 'Cerrar sesión'  },
    ];

    const navHtml = nav.map(item => {
      if (item.section !== undefined) {
        return `<div class="nav-section-label">${item.section}</div>`;
      }
      const isActive = item.page === activePage ? 'active' : '';
      const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
      return `
        <a href="${item.href}" class="nav-item ${isActive}" data-page="${item.page}">
          <span class="material-symbols-rounded">${item.icon}</span>
          ${item.text}
          ${badge}
        </a>`;
    }).join('');

    const owner = APP_DATA.propietaria;
    return `
      <div class="sidebar-brand">
        <div class="sidebar-brand-icon"><span class="material-symbols-rounded">home</span></div>
        <div>
          <div class="sidebar-brand-name">Casa Alquiler</div>
          <div class="sidebar-brand-sub">Panel de Gestión</div>
        </div>
      </div>
      <nav class="sidebar-nav">${navHtml}</nav>
      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="sidebar-user-avatar">${owner.initials}</div>
          <div>
            <div class="sidebar-user-name">${owner.nombre}</div>
            <div class="sidebar-user-role">Propietaria</div>
          </div>
        </div>
      </div>`;
  },

  /* Monta la sidebar en el DOM */
  init(activePage = '') {
    const el = document.getElementById('sidebar');
    if (el) el.innerHTML = this._html(activePage);

    this._bindOverlay();
    this._bindHamburger();
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.close(); });
  },

  _bindOverlay() {
    const ov = document.getElementById('sidebarOverlay');
    if (ov) ov.addEventListener('click', () => this.close());
  },

  _bindHamburger() {
    const btn = document.getElementById('hamburgerBtn');
    if (btn) btn.addEventListener('click', () => this.toggle());
  },

  toggle() {
    const sb = document.getElementById('sidebar');
    sb && sb.classList.contains('open') ? this.close() : this.open();
  },

  open() {
    document.getElementById('sidebar')?.classList.add('open');
    document.getElementById('sidebarOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  close() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
  },
};
