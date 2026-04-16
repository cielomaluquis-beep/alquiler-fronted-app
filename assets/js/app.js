/* ================================================
   APP.JS - Inicialización global + Modal helpers
   + Toast notifications compartidas
   ================================================ */

const App = {

  init() {
    const yr = document.getElementById('year');
    if (yr) yr.textContent = new Date().getFullYear();
    this.bindModals();
    this.initTheme();
  },

  /* ---- THEME HANDLING ---- */
  initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeIcon(savedTheme);

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
      });
    }
  },

  updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle span');
    if (icon) {
      icon.textContent = theme === 'light' ? 'dark_mode' : 'light_mode';
    }
  },

  /* ---- MODALES ---- */
  open(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  close(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    document.body.style.overflow = '';
  },

  bindModals() {
    document.querySelectorAll('.modal-overlay').forEach(ov => {
      ov.addEventListener('click', e => {
        if (e.target === ov) this.close(ov.id);
      });
    });
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ov = btn.closest('.modal-overlay');
        if (ov) this.close(ov.id);
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(ov => this.close(ov.id));
      }
    });
  },

  /* ---- TOAST NOTIFICATION ---- */
  showToast(message, type = 'success') {
    const colors = {
      success: 'var(--su)',
      danger:  'var(--er)',
      warning: 'var(--wa)',
      info:    'var(--in)',
    };
    const icons = {
      success: 'check_circle',
      danger:  'error',
      warning: 'warning',
      info:    'info',
    };

    // Mover toasts existentes hacia arriba
    document.querySelectorAll('.app-toast').forEach(t => {
      t.style.bottom = (parseInt(t.style.bottom) + 60) + 'px';
    });

    const el = document.createElement('div');
    el.className = 'app-toast';
    el.style.cssText = `
      position: fixed; bottom: 24px; right: 24px; z-index: 9999;
      background: var(--b1);
      border: 1px solid var(--border);
      border-left: 4px solid ${colors[type] || colors.success};
      padding: 12px 18px; border-radius: var(--radius-lg);
      color: var(--bc); font-size: 0.875rem; font-weight: 600;
      box-shadow: var(--shadow-lg);
      display: flex; align-items: center; gap: 10px;
      font-family: var(--font);
      max-width: 320px;
      animation: fadeInUp .25s ease;
      transition: opacity .3s, transform .3s;
    `;
    el.innerHTML = `
      <span class="material-symbols-rounded"
         style="color:${colors[type]};font-size:1.2rem;flex-shrink:0;">${icons[type] || icons.success}</span>
      <span>${message}</span>
    `;
    document.body.appendChild(el);

    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 300);
    }, 2600);
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
