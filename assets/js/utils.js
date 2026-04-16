/* ================================================
   UTILS.JS - Funciones de utilidad compartidas
   Sistema de Alquiler de Cuartos
   ================================================ */

const Utils = {

  /* ---- MONEDA ---- */
  currency(amount) {
    return 'S/. ' + Number(amount).toLocaleString('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  },

  /* ---- FECHA ---- */
  date(str, opts = {}) {
    if (!str) return '—';
    const d = new Date(str + 'T00:00:00');
    return d.toLocaleDateString('es-PE', {
      day: '2-digit', month: 'short', year: 'numeric',
      ...opts,
    });
  },

  /* ---- MES ACTUAL  (YYYY-MM) ---- */
  currentMonth() {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}`;
  },

  /* ---- MES LEGIBLE ---- */
  monthLabel(str) {
    if (!str) return '';
    const [y, m] = str.split('-');
    return new Date(y, m - 1, 1)
      .toLocaleDateString('es-PE', { month: 'long', year: 'numeric' });
  },

  /* ---- FECHA/HORA ACTUAL ---- */
  today() {
    return new Date().toLocaleDateString('es-PE', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });
  },

  /* ---- INICIALES ---- */
  initials(name) {
    return name.split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase();
  },

  /* ---- GRADIENTE POR NOMBRE ---- */
  _gradients: [
    ['#6366f1','#8b5cf6'], ['#3b82f6','#6366f1'],
    ['#22c55e','#16a34a'], ['#f59e0b','#ea580c'],
    ['#ef4444','#dc2626'], ['#ec4899','#a855f7'],
  ],
  gradient(name) {
    const i = name.charCodeAt(0) % this._gradients.length;
    const [a, b] = this._gradients[i];
    return `linear-gradient(135deg, ${a}, ${b})`;
  },

  /* ---- BADGE DE COBRO ---- */
  cobroBadge(estado) {
    const map = {
      pagado:    '<span class="badge badge-success">Pagado</span>',
      pendiente: '<span class="badge badge-warning">Pendiente</span>',
      atrasado:  '<span class="badge badge-danger">Atrasado</span>',
    };
    return map[estado] || estado;
  },

  /* ---- BADGE DE CUARTO ---- */
  cuartoBadge(estado) {
    const map = {
      ocupado:       '<span class="badge badge-success">Ocupado</span>',
      disponible:    '<span class="badge badge-info">Disponible</span>',
      mantenimiento: '<span class="badge badge-warning">Mantenimiento</span>',
    };
    return map[estado] || estado;
  },

  /* ---- MÉTODO DE PAGO ---- */
  metodoLabel(m) {
    return { efectivo:'💵 Efectivo', transferencia:'🏦 Transferencia', yape:'📱 Yape', plin:'📱 Plin' }[m] || (m || '—');
  },

  /* ---- LOOKUP HELPERS ---- */
  inquilino(id) { return APP_DATA.inquilinos.find(i => i.id === id) || null; },
  cuarto(id)    { return APP_DATA.cuartos.find(c => c.id === id) || null; },
  inquilinoByCuarto(cuarto_id) {
    return APP_DATA.inquilinos.find(i => i.cuarto_id === cuarto_id && i.estado === 'activo') || null;
  },

  /* ---- COBROS DEL MES ---- */
  cobrosDelMes(mes = null) {
    return APP_DATA.cobros.filter(c => c.mes === (mes || this.currentMonth()));
  },

  /* ---- TOTAL RECAUDADO ---- */
  totalRecaudado(mes = null) {
    return this.cobrosDelMes(mes)
      .filter(c => c.estado === 'pagado')
      .reduce((s, c) => s + c.monto, 0);
  },

  /* ---- PRODUCTOS BAJO STOCK ---- */
  bajosStock() {
    return APP_DATA.almacen.filter(p => p.stock <= p.stock_min);
  },

  /* ---- CONTADOR ANIMADO ---- */
  animateNumber(el, target, duration = 900, prefix = '', suffix = '') {
    if (!el) return;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString('es-PE') + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },

  /* ---- SALUDO SEGÚN HORA ---- */
  greeting(name) {
    const h = new Date().getHours();
    const g = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
    return `${g}, ${name.split(' ')[0]} 👋`;
  },
};
