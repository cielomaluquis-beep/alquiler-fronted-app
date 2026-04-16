/* ================================================
   DASHBOARD.JS - Lógica y renderizado del panel
   principal. Se apoya en data.js y utils.js.
   ================================================ */

const Dashboard = {

  init() {
    this.renderHeader();
    this.renderWelcomeBanner();
    this.renderStats();
    this.renderCobrosCard();
    this.renderRoomsCard();
    this.renderAlerts();
    this.renderPaymentsTable();
    this.initCharts();
  },

  /* ----------------------------------------
     HEADER (saludo + fecha + badge almacén)
     ---------------------------------------- */
  renderHeader() {
    const g = document.getElementById('greeting');
    if (g) g.textContent = Utils.greeting(APP_DATA.propietaria.nombre);

    const d = document.getElementById('todayDate');
    if (d) d.textContent = Utils.today();

    // monthLabel ya no está en el topbar, se muestra en cobrosMonthSub dentro del contenido
  },

  /* ----------------------------------------
     WELCOME BANNER
     ---------------------------------------- */
  renderWelcomeBanner() {
    const el = document.getElementById('welcomeStats');
    if (!el) return;

    const cuartos   = APP_DATA.cuartos;
    const ocupados  = cuartos.filter(c => c.estado === 'ocupado').length;
    const total     = cuartos.length;
    const libre     = cuartos.filter(c => c.estado === 'disponible').length;
    const recaudado = Utils.totalRecaudado();

    el.innerHTML = `
      <div class="welcome-stat">
        <div class="welcome-stat-value">${ocupados}/${total}</div>
        <div class="welcome-stat-label">Cuartos Ocupados</div>
      </div>
      <div class="welcome-stat">
        <div class="welcome-stat-value">${libre}</div>
        <div class="welcome-stat-label">Disponibles</div>
      </div>
      <div class="welcome-stat">
        <div class="welcome-stat-value">S/.${recaudado}</div>
        <div class="welcome-stat-label">Recaudado / Mes</div>
      </div>`;
  },

  /* ----------------------------------------
     STAT CARDS (4 tarjetas superiores)
     ---------------------------------------- */
  renderStats() {
    const container = document.getElementById('statsGrid');
    if (!container) return;

    const cuartos   = APP_DATA.cuartos;
    const inq       = APP_DATA.inquilinos.filter(i => i.estado === 'activo');
    const cobros    = Utils.cobrosDelMes();
    const pagados   = cobros.filter(c => c.estado === 'pagado');
    const atrasados = cobros.filter(c => c.estado === 'atrasado');
    const bajos     = Utils.bajosStock();

    const tarjetas = [
      {
        id: 'sc1', icon: 'door_open',
        label: 'Cuartos Ocupados',
        value: cuartos.filter(c => c.estado === 'ocupado').length,
        meta: `${cuartos.filter(c => c.estado === 'disponible').length} disponibles`,
        accent: 'var(--p)', bg: 'var(--accent-light)',
      },
      {
        id: 'sc2', icon: 'group',
        label: 'Inquilinos Activos',
        value: inq.length,
        meta: `${inq.filter(i => i.universidad === 'UNSA').length} de la UNSA`,
        accent: 'var(--su)', bg: 'rgba(34,197,94,0.1)',
      },
      {
        id: 'sc3', icon: 'payments',
        label: 'Pagos del Mes',
        value: pagados.length,
        meta: `${atrasados.length > 0 ? atrasados.length + ' atrasados' : 'Sin atrasos'}`,
        metaClass: atrasados.length > 0 ? 'bad' : 'ok',
        accent: 'var(--wa)', bg: 'rgba(245,158,11,0.1)',
      },
      {
        id: 'sc4', icon: 'inventory_2',
        label: 'Alertas de Stock',
        value: bajos.length,
        meta: bajos.length > 0 ? 'Reposición necesaria' : 'Stock en orden',
        metaClass: bajos.length > 0 ? 'bad' : 'ok',
        accent: bajos.length > 0 ? 'var(--er)' : 'var(--su)',
        bg:     bajos.length > 0 ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)',
      },
    ];

    container.innerHTML = tarjetas.map(t => `
      <div class="stat-card" style="--stat-accent:${t.accent}; --stat-bg:${t.bg};">
        <div class="stat-icon"><span class="material-symbols-rounded">${t.icon}</span></div>
        <div class="stat-content">
          <div class="stat-label">${t.label}</div>
          <div class="stat-value" id="${t.id}">0</div>
          <div class="stat-meta ${t.metaClass || ''}">${t.meta}</div>
        </div>
      </div>`).join('');

    // Animate counters after 200ms
    setTimeout(() => {
      tarjetas.forEach(t => Utils.animateNumber(document.getElementById(t.id), t.value));
    }, 200);
  },

  /* ----------------------------------------
     COBROS CARD (resumen + filas)
     ---------------------------------------- */
  renderCobrosCard() {
    const cobros    = Utils.cobrosDelMes();
    const total     = cobros.length;
    const pagados   = cobros.filter(c => c.estado === 'pagado').length;
    const pendientes= cobros.filter(c => c.estado === 'pendiente').length;
    const atrasados = cobros.filter(c => c.estado === 'atrasado').length;
    const recaudado = cobros.filter(c => c.estado === 'pagado').reduce((s,c) => s+c.monto, 0);
    const porCobrar = cobros.filter(c => c.estado !== 'pagado').reduce((s,c) => s+c.monto, 0);
    const pct       = total ? Math.round(pagados / total * 100) : 0;

    // Summary boxes
    const summEl = document.getElementById('cobrosSummary');
    if (summEl) summEl.innerHTML = `
      <div class="cobro-box pagado">
        <div class="cobro-box-val">${pagados}</div>
        <div class="cobro-box-lbl">Pagados</div>
      </div>
      <div class="cobro-box pendiente">
        <div class="cobro-box-val">${pendientes}</div>
        <div class="cobro-box-lbl">Pendientes</div>
      </div>
      <div class="cobro-box atrasado">
        <div class="cobro-box-val">${atrasados}</div>
        <div class="cobro-box-lbl">Atrasados</div>
      </div>`;

    // Progress bar
    const bar = document.getElementById('cobrosBar');
    if (bar) {
      const color = pct === 100 ? 'var(--success)' : pct >= 60 ? 'var(--warning)' : 'var(--danger)';
      bar.style.cssText = `width:${pct}%; background:${color};`;
    }
    const pctEl = document.getElementById('cobrosPct');
    if (pctEl) pctEl.textContent = pct + '%';

    // Amounts
    const recEl = document.getElementById('recaudado');
    if (recEl) recEl.textContent = Utils.currency(recaudado);
    const porEl = document.getElementById('porCobrar');
    if (porEl) porEl.textContent = Utils.currency(porCobrar);

    // Rows
    const rowsEl = document.getElementById('paymentRows');
    if (!rowsEl) return;
    rowsEl.innerHTML = cobros.map(c => {
      const inq    = Utils.inquilino(c.inquilino_id);
      const cuarto = Utils.cuarto(c.cuarto_id);
      if (!inq || !cuarto) return '';
      return `
        <div class="payment-row">
          <div class="avatar avatar-sm" style="background:${Utils.gradient(inq.nombre)}">
            ${Utils.initials(inq.nombre)}
          </div>
          <div class="payment-row-info">
            <div class="payment-row-name">${inq.nombre.split(' ').slice(0,2).join(' ')}</div>
            <div class="payment-row-detail">N° ${cuarto.numero} · ${c.fecha_pago ? Utils.date(c.fecha_pago) : 'Sin pagar'}</div>
          </div>
          ${Utils.cobroBadge(c.estado)}
          <div class="payment-row-amount">${Utils.currency(c.monto)}</div>
        </div>`;
    }).join('');
  },

  /* ----------------------------------------
     ROOMS CARD (estado visual de cuartos)
     ---------------------------------------- */
  renderRoomsCard() {
    const el = document.getElementById('roomsGrid');
    if (!el) return;
    el.innerHTML = APP_DATA.cuartos.map(cuarto => {
      const inq = Utils.inquilinoByCuarto(cuarto.id);
      const tenant = inq
        ? inq.nombre.split(' ').slice(0,2).join(' ')
        : cuarto.estado === 'disponible' ? 'Disponible' : 'Mantenimiento';
      return `
        <div class="room-pill">
          <div class="room-dot ${cuarto.estado}"></div>
          <div class="room-num">${cuarto.numero}</div>
          <div class="room-tenant">${tenant}</div>
          ${Utils.cuartoBadge(cuarto.estado)}
        </div>`;
    }).join('');
  },

  /* ----------------------------------------
     ALERTS PANEL
     ---------------------------------------- */
  renderAlerts() {
    const el = document.getElementById('alertsPanel');
    if (!el) return;

    const items = [];
    const cobros = Utils.cobrosDelMes();

    // Pagos atrasados
    cobros.filter(c => c.estado === 'atrasado').forEach(c => {
      const inq    = Utils.inquilino(c.inquilino_id);
      const cuarto = Utils.cuarto(c.cuarto_id);
      if (!inq || !cuarto) return;
      items.push({
        type: 'danger',  icon: 'error',
        title: `Pago atrasado — ${inq.nombre.split(' ')[0]}`,
        desc:  `Cuarto ${cuarto.numero} · ${Utils.currency(c.monto)}`,
      });
    });

    // Pagos pendientes
    cobros.filter(c => c.estado === 'pendiente').forEach(c => {
      const inq    = Utils.inquilino(c.inquilino_id);
      const cuarto = Utils.cuarto(c.cuarto_id);
      if (!inq || !cuarto) return;
      items.push({
        type: 'warning', icon: 'schedule',
        title: `Pendiente — ${inq.nombre.split(' ')[0]}`,
        desc:  `Cuarto ${cuarto.numero} · ${Utils.currency(c.monto)}`,
      });
    });

    // Stock bajo
    Utils.bajosStock().forEach(p => {
      items.push({
        type: 'warning', icon: 'inventory_2',
        title: `Stock bajo: ${p.nombre}`,
        desc:  `${p.stock} ${p.unidad} (mín. ${p.stock_min})`,
      });
    });

    if (!items.length) {
      el.innerHTML = `
        <div class="empty-state">
          <span class="material-symbols-rounded" style="color:var(--su); opacity:.8; font-size: 3rem;">check_circle</span>
          <p>Sin alertas pendientes</p>
        </div>`;
      return;
    }

    el.innerHTML = items.map(a => `
      <div class="alert-item">
        <div class="alert-icon ${a.type}"><span class="material-symbols-rounded" style="font-size: 1.25rem;">${a.icon}</span></div>
        <div class="alert-content">
          <div class="alert-title">${a.title}</div>
          <div class="alert-desc">${a.desc}</div>
        </div>
      </div>`).join('');
  },

  /* ----------------------------------------
     PAYMENTS TABLE (tabla completa)
     ---------------------------------------- */
  renderPaymentsTable() {
    const tbody = document.getElementById('paymentsTableBody');
    if (!tbody) return;

    const cobros = Utils.cobrosDelMes();
    tbody.innerHTML = cobros.map(c => {
      const inq    = Utils.inquilino(c.inquilino_id);
      const cuarto = Utils.cuarto(c.cuarto_id);
      if (!inq || !cuarto) return '';
      return `
        <tr>
          <td>
            <div class="td-user">
              <div class="avatar avatar-sm" style="background:${Utils.gradient(inq.nombre)}">
                ${Utils.initials(inq.nombre)}
              </div>
              <div>
                <div class="td-user-name">${inq.nombre.split(' ').slice(0,2).join(' ')}</div>
                <div class="td-user-sub">${inq.universidad}</div>
              </div>
            </div>
          </td>
          <td><span class="td-room">N° ${cuarto.numero}</span> · Piso ${cuarto.piso}</td>
          <td class="td-amount ${c.estado === 'pagado' ? 'green' : ''}">${Utils.currency(c.monto)}</td>
          <td>${c.fecha_pago ? Utils.date(c.fecha_pago) : '<span style="color:var(--text-muted)">—</span>'}</td>
          <td>${Utils.metodoLabel(c.metodo)}</td>
          <td>${Utils.cobroBadge(c.estado)}</td>
        </tr>`;
    }).join('');
  },

  /* ----------------------------------------
     CHARTS (Chart.js)
     ---------------------------------------- */
  initCharts() {
    this._roomsDonut();
    this._monthlyBar();
  },

  _roomsDonut() {
    const canvas = document.getElementById('roomsChart');
    if (!canvas) return;
    const c = APP_DATA.cuartos;
    new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Ocupados', 'Disponibles', 'Mantenimiento'],
        datasets: [{
          data: [
            c.filter(x => x.estado === 'ocupado').length,
            c.filter(x => x.estado === 'disponible').length,
            c.filter(x => x.estado === 'mantenimiento').length,
          ],
          backgroundColor: ['rgba(34,197,94,.85)', 'rgba(59,130,246,.85)', 'rgba(245,158,11,.85)'],
          borderColor:     ['#22c55e','#3b82f6','#f59e0b'],
          borderWidth: 2, hoverOffset: 6,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '74%',
        plugins: { legend: { display: false } },
        animation: { animateScale: true, duration: 900 },
      },
    });

    const leg = document.getElementById('roomsLegend');
    if (leg) {
      const items = [
        { color:'#22c55e', label:'Ocupados',      value: c.filter(x=>x.estado==='ocupado').length },
        { color:'#3b82f6', label:'Disponibles',   value: c.filter(x=>x.estado==='disponible').length },
        { color:'#f59e0b', label:'Mantenimiento', value: c.filter(x=>x.estado==='mantenimiento').length },
      ];
      leg.innerHTML = items.map(i => `
        <div class="legend-item">
          <div class="legend-dot" style="background:${i.color}"></div>
          <span class="legend-label">${i.label}</span>
          <span class="legend-val">${i.value}</span>
        </div>`).join('');
    }
  },

  _monthlyBar() {
    const canvas = document.getElementById('monthlyChart');
    if (!canvas) return;

    const labels    = [];
    const collected = [];
    const expected  = [];
    const now       = new Date();

    for (let i = 5; i >= 0; i--) {
      const d   = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      labels.push(d.toLocaleDateString('es-PE', { month: 'short' }));
      const cobros = APP_DATA.cobros.filter(c => c.mes === key);
      collected.push(cobros.filter(c => c.estado === 'pagado').reduce((s,c)=>s+c.monto,0));
      expected.push(cobros.reduce((s,c)=>s+c.monto,0));
    }

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Recaudado',
            data: collected,
            backgroundColor: 'rgba(99,102,241,.85)',
            borderColor: '#6366f1',
            borderWidth: 1, borderRadius: 6,
          },
          {
            label: 'Esperado',
            data: expected,
            backgroundColor: 'rgba(99,102,241,.15)',
            borderColor: 'rgba(99,102,241,.4)',
            borderWidth: 1, borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color:'var(--text-secondary)', font:{ size:12, family:'Inter' }, boxWidth:12, padding:16 },
          },
          tooltip: {
            callbacks: { label: ctx => ` ${ctx.dataset.label}: ${Utils.currency(ctx.raw)}` },
          },
        },
        scales: {
          x: { grid:{ color:'var(--border)' }, ticks:{ color:'var(--text-secondary)', font:{ family:'Inter' } } },
          y: {
            grid: { color:'var(--border)' },
            ticks: { color:'var(--text-secondary)', font:{ family:'Inter' }, callback: v => 'S/.'+v },
          },
        },
      },
    });
  },
};

document.addEventListener('DOMContentLoaded', () => Dashboard.init());
