// ── TAB SWITCHING ──
function switchTab(tabName, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('tab-' + tabName).classList.add('active');
}

// ── TASK FILTERS ──
let taskFilters = { product: 'all', status: 'all' };

function filterTasks(type, value, btn) {
  taskFilters[type] = value;
  // Update active button in its group only
  btn.closest('.filter-group').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyTaskFilters();
}

function applyTaskFilters() {
  document.querySelectorAll('#tasks-tbody tr').forEach(row => {
    const p = row.dataset.product;
    const s = row.dataset.status;
    const showP = taskFilters.product === 'all' || p === taskFilters.product;
    const showS = taskFilters.status === 'all' || s === taskFilters.status;
    row.style.display = (showP && showS) ? '' : 'none';
  });
}

// ── TICKET FILTERS ──
let ticketFilters = { product: 'all', status: 'all' };

function filterTickets(type, value, btn) {
  ticketFilters[type] = value;
  btn.closest('.filter-group').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyTicketFilters();
}

function applyTicketFilters() {
  document.querySelectorAll('#tickets-list .ticket-card').forEach(card => {
    const p = card.dataset.product;
    const s = card.dataset.status;
    const showP = ticketFilters.product === 'all' || p === ticketFilters.product;
    const showS = ticketFilters.status === 'all' || s === ticketFilters.status;
    card.style.display = (showP && showS) ? '' : 'none';
  });
}

// ── TEAM DEV SELECT ──
const devData = {
  karthik: {
    name: 'Karthik R', role: 'Senior Dev', status: 'Normal', count: 1,
    avatar: 'KR', avatarBg: 'linear-gradient(135deg,#2d4a2d,#3d6b3d)',
    statusColor: '#22c55e',
    tasks: [
      { id: 'TSK-001', icon: '🐛', title: 'Fix message delivery delay in group chats', product: 'cliq', status: 'in-progress' },
      { id: 'TSK-006', icon: '📋', title: 'Migrate notification service to new queue', product: 'cliq', status: 'done' },
    ],
    tickets: [
      { id: 'TKT-066', icon: 'Q', title: "What's the max file size we support for attachments?", product: 'arattai', status: 'resolved' },
    ]
  },
  priya: {
    name: 'Priya S', role: 'Dev', status: 'Busy', count: 3,
    avatar: 'PS', avatarBg: 'linear-gradient(135deg,#4a3a1a,#6b521a)',
    statusColor: '#f59e0b',
    tasks: [
      { id: 'TSK-004', icon: '✨', title: 'Add bulk export for chat transcripts', product: 'cliq', status: 'backlog' },
      { id: 'TSK-007', icon: '🐛', title: 'Fix file upload size validation bypass', product: 'arattai', status: 'in-progress' },
    ],
    tickets: [
      { id: 'TKT-064', icon: '●', title: 'Need support for custom emoji reactions', product: 'cliq', status: 'in-progress' },
    ]
  },
  arun: {
    name: 'Arun M', role: 'Senior Dev', status: 'Busy', count: 2,
    avatar: 'AM', avatarBg: 'linear-gradient(135deg,#4a3a1a,#6b521a)',
    statusColor: '#f59e0b',
    tasks: [
      { id: 'TSK-002', icon: '📋', title: 'Implement visitor routing rules engine', product: 'salesiq', status: 'in-progress' },
    ],
    tickets: [
      { id: 'TKT-065', icon: '●', title: 'SalesIQ widget not loading on Safari 17.4', product: 'salesiq', status: 'assigned' },
    ]
  },
  divya: {
    name: 'Divya K', role: 'Dev', status: 'Busy', count: 2,
    avatar: 'DK', avatarBg: 'linear-gradient(135deg,#4a3a1a,#6b521a)',
    statusColor: '#f59e0b',
    tasks: [
      { id: 'TSK-005', icon: '🔍', title: 'Investigate memory leak in websocket handler', product: 'salesiq', status: 'in-progress' },
    ],
    tickets: [
      { id: 'TKT-062', icon: 'Q', title: 'How to configure webhook retry policy?', product: 'salesiq', status: 'assigned' },
    ]
  },
  ravi: {
    name: 'Ravi T', role: 'Lead', status: 'Normal', count: 1,
    avatar: 'RT', avatarBg: 'linear-gradient(135deg,#2d4a2d,#3d6b3d)',
    statusColor: '#22c55e',
    tasks: [
      { id: 'TSK-003', icon: '🔥', title: 'Patch XSS vulnerability in chat widget', product: 'arattai', status: 'in-review' },
      { id: 'TSK-009', icon: '🔥', title: 'Hotfix: Token refresh failing on mobile SDK', product: 'cliq', status: 'done' },
    ],
    tickets: []
  },
  sneha: {
    name: 'Sneha P', role: 'Dev', status: 'Available', count: 0,
    avatar: 'SP', avatarBg: 'linear-gradient(135deg,#2a2a3e,#3a3a52)',
    statusColor: '#50506a',
    tasks: [], tickets: []
  }
};

const productTagMap = {
  cliq: '<span class="product-tag cliq">Cliq</span>',
  salesiq: '<span class="product-tag salesiq">SalesIQ</span>',
  arattai: '<span class="product-tag arattai">Arattai</span>',
};

const statusTagMap = {
  'in-progress': '<span class="status-tag in-progress">In Progress</span>',
  'in-review':   '<span class="status-tag in-review">In Review</span>',
  'done':        '<span class="status-tag done">Done</span>',
  'backlog':     '<span class="status-tag backlog">Backlog</span>',
  'assigned':    '<span class="status-tag assigned">Assigned</span>',
  'resolved':    '<span class="status-tag resolved">Resolved</span>',
  'open':        '<span class="status-tag open">Open</span>',
};

function selectDev(devId, el) {
  document.querySelectorAll('.dev-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');

  const d = devData[devId];
  const statusClass = d.status === 'Normal' ? 'status-normal' : d.status === 'Busy' ? 'status-busy' : 'status-available';

  let tasksHTML = d.tasks.length === 0
    ? '<div style="color:var(--text-muted);font-size:12px;padding:8px 0;">No assigned tasks</div>'
    : d.tasks.map(t => `
      <div class="dev-work-item">
        <div class="dev-work-id">${t.id}</div>
        <div class="dev-work-icon">${t.icon}</div>
        <div class="dev-work-title">${t.title}</div>
        <div class="dev-work-tags">${productTagMap[t.product] || ''} ${statusTagMap[t.status] || ''}</div>
      </div>`).join('');

  let ticketsHTML = d.tickets.length === 0
    ? '<div style="color:var(--text-muted);font-size:12px;padding:8px 0;">No assigned tickets</div>'
    : d.tickets.map(t => `
      <div class="dev-work-item">
        <div class="dev-work-id">${t.id}</div>
        <div class="dev-work-icon" style="font-size:11px;padding:2px 6px;background:rgba(6,182,212,.1);color:#06b6d4;border-radius:4px;border:1px solid rgba(6,182,212,.2);">Q</div>
        <div class="dev-work-title">${t.title}</div>
        <div class="dev-work-tags">${productTagMap[t.product] || ''} ${statusTagMap[t.status] || ''}</div>
      </div>`).join('');

  document.getElementById('team-detail').innerHTML = `
    <div class="dev-profile-header">
      <div class="dev-profile-left">
        <div class="dev-profile-avatar" style="background:${d.avatarBg};">${d.avatar}</div>
        <div>
          <div class="dev-profile-name">${d.name}</div>
          <div class="dev-profile-role">${d.role} · Active</div>
        </div>
      </div>
      <div class="dev-status-badge">
        <span style="width:6px;height:6px;border-radius:50%;background:${d.statusColor};display:inline-block;"></span>
        ${d.status} · ${d.count} active item${d.count !== 1 ? 's' : ''}
      </div>
    </div>
    <div class="dev-section">
      <div class="dev-section-title">Assigned Tasks (${d.tasks.length})</div>
      ${tasksHTML}
    </div>
    <div class="dev-section">
      <div class="dev-section-title">Assigned Tickets (${d.tickets.length})</div>
      ${ticketsHTML}
    </div>
  `;
}

// ── MODAL ──
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}
function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}
function submitTicket() {
  const title = document.getElementById('ticketTitle').value.trim();
  if (!title) {
    const inp = document.getElementById('ticketTitle');
    inp.style.borderColor = '#ef4444';
    inp.focus();
    setTimeout(() => inp.style.borderColor = '', 1500);
    return;
  }
  closeModal();
  ['ticketTitle', 'ticketAssignee', 'ticketDesc'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('ticketIsQuery').checked = false;
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}