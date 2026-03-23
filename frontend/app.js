// ============================================================
// RESOLVE — Shared JavaScript Utilities & Data Store
// ============================================================

// ── LOCAL STORAGE KEYS ──────────────────────────────────────
const KEYS = {
  USERS: 'resolve_users',
  COMPLAINTS: 'resolve_complaints',
  SESSION: 'resolve_session',
  ADMIN_SESSION: 'resolve_admin_session'
};

// ── SEED DATA ────────────────────────────────────────────────
const SEED_ADMIN = { id: 'admin_001', email: 'admin@resolve.io', password: 'admin123', name: 'Admin', role: 'admin' };

const SEED_USERS = [
  { id: 'user_001', email: 'priya@email.com', password: 'user123', name: 'Priya Sharma', phone: '+91 98765 43210', joinDate: '2024-01-15' },
  { id: 'user_002', email: 'rahul@email.com', password: 'user123', name: 'Rahul Mehta', phone: '+91 87654 32109', joinDate: '2024-02-20' },
];

const SEED_COMPLAINTS = [
  {
    id: 'CMP-2025-001',
    userId: 'user_001',
    userName: 'Priya Sharma',
    userEmail: 'priya@email.com',
    subject: 'Billing discrepancy in monthly statement',
    description: 'My last three billing statements show incorrect charges. The premium plan fee was charged twice for March.',
    category: 'Billing',
    product: 'Premium Plan',
    severity: 'High',
    sentiment: 'Frustrated',
    status: 'In Progress',
    channel: 'Web Portal',
    createdAt: '2025-03-10T09:15:00Z',
    updatedAt: '2025-03-12T14:30:00Z',
    slaDeadline: '2025-03-17T09:15:00Z',
    assignedTo: 'Support Team A',
    aiInsight: 'Similar billing issue reported by 12 users this month. Likely relates to the March billing cycle migration.',
    draftResponse: 'Dear Priya, We sincerely apologise for the billing discrepancy you experienced. We have reviewed your account and confirmed the duplicate charge. A full refund of ₹2,499 will be credited within 3-5 business days. We have also applied a one-month service credit as a goodwill gesture.',
    timeline: [
      { time: '2025-03-10T09:15:00Z', event: 'Complaint submitted via Web Portal', type: 'created' },
      { time: '2025-03-10T09:16:00Z', event: 'AI categorised: Billing / High Severity', type: 'ai' },
      { time: '2025-03-11T10:00:00Z', event: 'Assigned to Support Team A', type: 'assigned' },
      { time: '2025-03-12T14:30:00Z', event: 'Agent reviewed — investigation in progress', type: 'update' },
    ]
  },
  {
    id: 'CMP-2025-002',
    userId: 'user_002',
    userName: 'Rahul Mehta',
    userEmail: 'rahul@email.com',
    subject: 'Mobile app crashes on login',
    description: 'The mobile application keeps crashing whenever I try to log in after the recent update. Running iOS 17.2.',
    category: 'Technical',
    product: 'Mobile App',
    severity: 'Medium',
    sentiment: 'Annoyed',
    status: 'Open',
    channel: 'Email',
    createdAt: '2025-03-14T11:22:00Z',
    updatedAt: '2025-03-14T11:22:00Z',
    slaDeadline: '2025-03-21T11:22:00Z',
    assignedTo: 'Tech Support',
    aiInsight: 'Crash pattern correlates with v4.2.1 update. Engineering team notified. 47 similar reports.',
    draftResponse: 'Dear Rahul, Thank you for reporting this issue. We are aware of a compatibility issue affecting some iOS 17.2 users following the v4.2.1 update. Our engineering team is actively working on a patch expected within 48 hours. As a temporary workaround, please try clearing app cache and reinstalling.',
    timeline: [
      { time: '2025-03-14T11:22:00Z', event: 'Complaint received via Email', type: 'created' },
      { time: '2025-03-14T11:23:00Z', event: 'AI categorised: Technical / Medium Severity', type: 'ai' },
      { time: '2025-03-14T11:24:00Z', event: 'Duplicate detection: 46 similar complaints found', type: 'ai' },
    ]
  },
  {
    id: 'CMP-2025-003',
    userId: 'user_001',
    userName: 'Priya Sharma',
    userEmail: 'priya@email.com',
    subject: 'Slow customer service response times',
    description: 'I have been waiting over 5 business days for a response to my previous ticket. This is unacceptable.',
    category: 'Service Quality',
    product: 'Customer Support',
    severity: 'Low',
    sentiment: 'Dissatisfied',
    status: 'Resolved',
    channel: 'Web Portal',
    createdAt: '2025-03-01T16:45:00Z',
    updatedAt: '2025-03-03T10:00:00Z',
    slaDeadline: '2025-03-08T16:45:00Z',
    assignedTo: 'Support Team B',
    resolution: 'Apologised for delay, escalated to senior support, and resolved original query within 24 hours.',
    aiInsight: 'Response time SLA breached for 8.2% of tickets in February. Root cause: understaffing during peak hours.',
    draftResponse: 'Dear Priya, We deeply apologise for the extended wait time. This falls below our service standards. Your original query has now been escalated and resolved. We have also applied a service credit to your account.',
    timeline: [
      { time: '2025-03-01T16:45:00Z', event: 'Complaint submitted via Web Portal', type: 'created' },
      { time: '2025-03-02T09:00:00Z', event: 'AI categorised: Service Quality / Low Severity', type: 'ai' },
      { time: '2025-03-03T09:30:00Z', event: 'Assigned to Support Team B', type: 'assigned' },
      { time: '2025-03-03T10:00:00Z', event: 'Resolved — apology sent, credit applied', type: 'resolved' },
    ]
  }
];

// ── INIT DATA STORE ──────────────────────────────────────────
function initStore() {
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem(KEYS.COMPLAINTS)) {
    localStorage.setItem(KEYS.COMPLAINTS, JSON.stringify(SEED_COMPLAINTS));
  }
}

// ── USER AUTH ────────────────────────────────────────────────
function getUsers() {
  return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

function registerUser(name, email, password, phone) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, error: 'An account with this email already exists.' };
  }
  const user = {
    id: 'user_' + Date.now(),
    email, password, name, phone,
    joinDate: new Date().toISOString().split('T')[0]
  };
  users.push(user);
  saveUsers(users);
  return { success: true, user };
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { success: false, error: 'Invalid email or password.' };
  const session = { userId: user.id, name: user.name, email: user.email, loginTime: Date.now() };
  localStorage.setItem(KEYS.SESSION, JSON.stringify(session));
  return { success: true, user };
}

function loginAdmin(email, password) {
  if (email === SEED_ADMIN.email && password === SEED_ADMIN.password) {
    localStorage.setItem(KEYS.ADMIN_SESSION, JSON.stringify({ ...SEED_ADMIN, loginTime: Date.now() }));
    return { success: true };
  }
  return { success: false, error: 'Invalid admin credentials.' };
}

function getSession() {
  const s = localStorage.getItem(KEYS.SESSION);
  return s ? JSON.parse(s) : null;
}

function getAdminSession() {
  const s = localStorage.getItem(KEYS.ADMIN_SESSION);
  return s ? JSON.parse(s) : null;
}

function logout() {
  localStorage.removeItem(KEYS.SESSION);
}

function logoutAdmin() {
  localStorage.removeItem(KEYS.ADMIN_SESSION);
}

// ── COMPLAINTS ───────────────────────────────────────────────
function getComplaints() {
  return JSON.parse(localStorage.getItem(KEYS.COMPLAINTS) || '[]');
}

function saveComplaints(complaints) {
  localStorage.setItem(KEYS.COMPLAINTS, JSON.stringify(complaints));
}

function getComplaintsByUser(userId) {
  return getComplaints().filter(c => c.userId === userId);
}

function getComplaintById(id) {
  return getComplaints().find(c => c.id === id);
}

function submitComplaint(userId, userName, userEmail, data) {
  const complaints = getComplaints();
  const id = 'CMP-' + new Date().getFullYear() + '-' + String(complaints.length + 1).padStart(3, '0');
  const now = new Date().toISOString();

  // AI mock categorisation
  const categoryMap = {
    billing: 'Billing', payment: 'Billing', charge: 'Billing', invoice: 'Billing',
    app: 'Technical', crash: 'Technical', error: 'Technical', bug: 'Technical', login: 'Technical',
    slow: 'Performance', speed: 'Performance', loading: 'Performance',
    service: 'Service Quality', support: 'Service Quality', response: 'Service Quality',
    delivery: 'Delivery', shipping: 'Delivery', package: 'Delivery',
  };

  let category = 'General';
  const lc = (data.subject + ' ' + data.description).toLowerCase();
  for (const [keyword, cat] of Object.entries(categoryMap)) {
    if (lc.includes(keyword)) { category = cat; break; }
  }

  const sentiments = ['Frustrated', 'Annoyed', 'Dissatisfied', 'Concerned', 'Upset'];
  const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];

  const slaHours = data.severity === 'High' ? 72 : data.severity === 'Medium' ? 120 : 168;
  const slaDeadline = new Date(Date.now() + slaHours * 3600000).toISOString();

  const complaint = {
    id,
    userId, userName, userEmail,
    subject: data.subject,
    description: data.description,
    category,
    product: data.product || 'General',
    severity: data.severity || 'Medium',
    sentiment,
    status: 'Open',
    channel: 'Web Portal',
    createdAt: now,
    updatedAt: now,
    slaDeadline,
    assignedTo: 'Support Team',
    aiInsight: `AI Analysis: This complaint has been categorised as ${category}. Sentiment analysis indicates ${sentiment.toLowerCase()} tone. No exact duplicate found; 2 related complaints identified.`,
    draftResponse: `Dear ${userName}, Thank you for bringing this to our attention. We have received your complaint regarding "${data.subject}" and it has been assigned to our ${category} team. We aim to resolve this within ${slaHours / 24} business days. Your reference number is ${id}.`,
    timeline: [
      { time: now, event: 'Complaint submitted via Web Portal', type: 'created' },
      { time: new Date(Date.now() + 2000).toISOString(), event: `AI categorised: ${category} / ${data.severity || 'Medium'} Severity — Sentiment: ${sentiment}`, type: 'ai' },
    ]
  };

  complaints.push(complaint);
  saveComplaints(complaints);
  return complaint;
}

function updateComplaintStatus(id, status, note) {
  const complaints = getComplaints();
  const idx = complaints.findIndex(c => c.id === id);
  if (idx === -1) return false;
  complaints[idx].status = status;
  complaints[idx].updatedAt = new Date().toISOString();
  if (note) {
    complaints[idx].timeline.push({
      time: new Date().toISOString(),
      event: note,
      type: status === 'Resolved' ? 'resolved' : 'update'
    });
    if (status === 'Resolved') {
      complaints[idx].resolution = note;
    }
  }
  saveComplaints(complaints);
  return true;
}

// ── TIME HELPERS ─────────────────────────────────────────────
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateTime(dateStr) {
  return new Date(dateStr).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function slaStatus(deadlineStr) {
  const diff = new Date(deadlineStr).getTime() - Date.now();
  const hours = Math.floor(diff / 3600000);
  if (diff < 0) return { label: 'SLA Breached', class: 'badge-open', hours: 0 };
  if (hours < 24) return { label: `${hours}h remaining`, class: 'badge-progress', hours };
  const days = Math.floor(hours / 24);
  return { label: `${days}d remaining`, class: 'badge-resolved', hours };
}

// ── TOAST ────────────────────────────────────────────────────
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success'
        ? '<polyline points="20 6 9 17 4 12"></polyline>'
        : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
    </svg>
    ${message}
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { requestAnimationFrame(() => { toast.classList.add('show'); }); });
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ── ICONS ────────────────────────────────────────────────────
const ICONS = {
  home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
  complaints: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
  analytics: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
  settings: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
  plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  ai: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>`,
  bell: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
  filter: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`,
  chevronRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
  clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
};

// Init on load
initStore();
