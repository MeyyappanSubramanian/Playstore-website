/* ===================================================
   PlayStore – Dashboard JavaScript
   =================================================== */

// ── Theme Toggle ──────────────────────────────────
document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    btn.querySelector('i').className = isDark
      ? 'bi bi-moon-stars-fill'
      : 'bi bi-sun-fill';
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  });
});
// Apply saved theme
(function() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    document.querySelectorAll('.theme-toggle-btn i').forEach(i => {
      i.className = saved === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    });
  }
})();

// ── Sidebar Toggle (Mobile) ───────────────────────
function toggleSidebar() {
  const sidebar  = document.getElementById('dashSidebar');
  const overlay  = document.getElementById('dashOverlay');
  const isOpen   = sidebar.classList.contains('open');
  sidebar.classList.toggle('open', !isOpen);
  overlay.classList.toggle('show', !isOpen);
}

// ── Section Switching ────────────────────────────
function showSection(id, link) {
  // Hide all sections
  document.querySelectorAll('.dash-section').forEach(s => s.classList.remove('active'));
  // Remove active from all nav links
  document.querySelectorAll('.dash-nav-link').forEach(a => a.classList.remove('active'));
  // Show target section
  const section = document.getElementById('section-' + id);
  if (section) section.classList.add('active');
  // Activate nav link
  if (link) link.classList.add('active');
  // Update top bar title
  const titles = { analytics: 'Analytics', users: 'User Management', orders: 'Orders', messages: 'Messages' };
  const titleEl = document.getElementById('sectionTitle');
  if (titleEl) titleEl.textContent = titles[id] || id;
  // Close mobile sidebar
  if (window.innerWidth < 992) {
    document.getElementById('dashSidebar').classList.remove('open');
    document.getElementById('dashOverlay').classList.remove('show');
  }
  // Prevent default link navigation
  return false;
}

// ── Stat Counter Animation ───────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-value[data-target]').forEach(el => {
    const target  = parseInt(el.getAttribute('data-target'));
    const duration = 1500;
    const step     = Math.ceil(target / (duration / 16));
    let current    = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString();
    }, 16);
  });
}

// ── Bar Chart ─────────────────────────────────────
function renderBarChart() {
  const chartEl  = document.getElementById('barChart');
  const labelEl  = document.getElementById('barLabels');
  if (!chartEl) return;

  const data = [
    { month: 'Jan', value: 180 },
    { month: 'Feb', value: 220 },
    { month: 'Mar', value: 195 },
    { month: 'Apr', value: 310 },
    { month: 'May', value: 280 },
    { month: 'Jun', value: 340 },
    { month: 'Jul', value: 390 },
    { month: 'Aug', value: 420 },
    { month: 'Sep', value: 375 },
    { month: 'Oct', value: 460 },
    { month: 'Nov', value: 500 },
    { month: 'Dec', value: 488 },
  ];

  const max = Math.max(...data.map(d => d.value));

  chartEl.innerHTML = '';
  labelEl.innerHTML = '';

  data.forEach(d => {
    const heightPct = Math.round((d.value / max) * 100);

    const bar = document.createElement('div');
    bar.className = 'dash-bar';
    bar.style.cssText = `flex:1;background:var(--primary);border-radius:4px 4px 0 0;
      height:${heightPct}%;opacity:0.8;cursor:pointer;transition:opacity .2s;`;
    bar.title = `${d.month}: ${d.value.toLocaleString()} downloads`;
    bar.addEventListener('mouseover', () => bar.style.opacity = '1');
    bar.addEventListener('mouseout',  () => bar.style.opacity = '0.8');
    chartEl.appendChild(bar);

    const lbl = document.createElement('div');
    lbl.className = 'dash-bar-label';
    lbl.textContent = d.month;
    labelEl.appendChild(lbl);
  });
}

// ── Delete User Row ──────────────────────────────
function deleteRow(btn) {
  const row = btn.closest('tr');
  if (row && confirm('Delete this user?')) {
    row.style.opacity = '0.5';
    row.style.transition = 'opacity 0.3s';
    setTimeout(() => row.remove(), 300);
  }
}

// ── Mark Message Read ─────────────────────────────
function markRead(el) {
  el.classList.remove('unread');
  const dot = el.querySelector('.dash-unread-dot');
  if (dot) dot.remove();
  const name = el.querySelector('.fw-semibold');
  if (name) name.style.fontWeight = '400';
}

// ── Change Order Status ───────────────────────────
function changeOrderStatus(select) {
  const td     = select.closest('td');
  const statusCell = select.closest('tr').querySelector('td:nth-child(6)');
  const val    = select.value;
  const styles = {
    Completed: 'background:rgba(1,135,95,.12);color:var(--primary);',
    Pending:   'background:rgba(251,188,5,.12);color:#FBBC05;',
    Refunded:  'background:rgba(234,67,53,.12);color:#EA4335;',
  };
  if (statusCell && styles[val]) {
    statusCell.innerHTML = `<span class="badge" style="${styles[val]}">${val}</span>`;
  }
}

// ── Dashboard Toast ───────────────────────────────
function showDashToast(msg, type = 'success') {
  const existing = document.getElementById('dashToast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'dashToast';
  toast.className = `toast align-items-center text-bg-${type} border-0 position-fixed bottom-0 end-0 m-3`;
  toast.style.zIndex = '9999';
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"><i class="bi bi-check-circle-fill me-2"></i>${msg}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;
  document.body.appendChild(toast);
  new bootstrap.Toast(toast, { delay: 3000 }).show();
}

// ── Init ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  renderBarChart();
});