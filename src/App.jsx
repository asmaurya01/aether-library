import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard, BookOpen, Tags, Users, ArrowUpRight, ArrowDownLeft,
  AlertTriangle, IndianRupee, BarChart3, Settings, Search, Bell, Sun, Moon,
  Plus, Edit2, Trash2, Download, Upload, X, Check, ChevronLeft,
  ChevronRight, Grid, List, BookMarked, Printer, CheckCircle2, MoreHorizontal
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from 'recharts';

// Inline SVG Gradient Book Covers (works offline & inside APK)
const makeCover = (title, author, c1, c2) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="300" height="420" rx="16" fill="url(#g)"/>
    <circle cx="260" cy="60" r="90" fill="rgba(255,255,255,0.12)"/>
    <circle cx="40" cy="360" r="110" fill="rgba(0,0,0,0.15)"/>
    <rect x="24" y="24" width="252" height="372" rx="10" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
    <text x="38" y="88" font-family="Inter, sans-serif" font-size="11" fill="rgba(255,255,255,0.75)" letter-spacing="2">AETHER EDITION</text>
    <text x="38" y="185" font-family="Inter, sans-serif" font-size="22" font-weight="700" fill="#ffffff">${title.slice(0, 18)}</text>
    <text x="38" y="216" font-family="Inter, sans-serif" font-size="18" font-weight="600" fill="rgba(255,255,255,0.9)">${title.slice(18, 36)}</text>
    <line x1="38" y1="250" x2="100" y2="250" stroke="rgba(255,255,255,0.6)" stroke-width="2"/>
    <text x="38" y="340" font-family="Inter, sans-serif" font-size="14" fill="rgba(255,255,255,0.88)">${author}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const INITIAL_BOOKS = [
  { id: 'BK-101', title: 'Atomic Habits', author: 'James Clear', isbn: '978-0735211292', category: 'Self-Help', publisher: 'Avery', year: 2018, total: 10, available: 6, rack: 'A-12', desc: 'An easy and proven way to build good habits and break bad ones.', cover: makeCover('Atomic Habits', 'James Clear', '#4F46E5', '#0EA5E9') },
  { id: 'BK-102', title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', category: 'Technology', publisher: 'Prentice Hall', year: 2008, total: 8, available: 5, rack: 'T-04', desc: 'A handbook of agile software craftsmanship.', cover: makeCover('Clean Code', 'Robert C. Martin', '#0F172A', '#3B82F6') },
  { id: 'BK-103', title: 'The Psychology of Money', author: 'Morgan Housel', isbn: '978-0857197689', category: 'Finance', publisher: 'Harriman House', year: 2020, total: 12, available: 8, rack: 'F-02', desc: 'Timeless lessons on wealth, greed, and happiness.', cover: makeCover('Psychology of Money', 'Morgan Housel', '#059669', '#14B8A6') },
  { id: 'BK-104', title: 'Dune', author: 'Frank Herbert', isbn: '978-0441172719', category: 'Sci-Fi', publisher: 'Ace Books', year: 1965, total: 6, available: 2, rack: 'S-09', desc: 'Epic science fiction masterpiece set on the desert planet Arrakis.', cover: makeCover('Dune', 'Frank Herbert', '#B45309', '#EA580C') },
  { id: 'BK-105', title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '978-0062316097', category: 'History', publisher: 'Harper', year: 2015, total: 9, available: 7, rack: 'H-01', desc: 'A brief history of humankind.', cover: makeCover('Sapiens', 'Yuval Noah Harari', '#7C3AED', '#EC4899') },
  { id: 'BK-106', title: 'Deep Work', author: 'Cal Newport', isbn: '978-1455586691', category: 'Self-Help', publisher: 'Grand Central', year: 2016, total: 7, available: 4, rack: 'A-15', desc: 'Rules for focused success in a distracted world.', cover: makeCover('Deep Work', 'Cal Newport', '#1E3A8A', '#6366F1') },
  { id: 'BK-107', title: 'Designing Data-Intensive Apps', author: 'Martin Kleppmann', isbn: '978-1449373320', category: 'Technology', publisher: "O'Reilly", year: 2017, total: 5, available: 1, rack: 'T-11', desc: 'The big ideas behind reliable, scalable, and maintainable systems.', cover: makeCover('Data-Intensive Apps', 'Martin Kleppmann', '#BE123C', '#9333EA') },
  { id: 'BK-108', title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', isbn: '978-0374533557', category: 'Psychology', publisher: 'Farrar, Straus', year: 2011, total: 8, available: 6, rack: 'P-03', desc: 'Explores the two systems that drive the way we think.', cover: makeCover('Thinking Fast & Slow', 'Daniel Kahneman', '#0E7490', '#2563EB') },
];

const INITIAL_MEMBERS = [
  { id: 'MEM-001', name: 'Aarav Sharma', mobile: '9876543210', email: 'aarav.s@mail.com', address: 'Civil Lines, Jabalpur', joined: '2026-01-14', status: 'Active' },
  { id: 'MEM-002', name: 'Priya Verma', mobile: '9823456781', email: 'priya.v@mail.com', address: 'Wright Town, Jabalpur', joined: '2026-02-02', status: 'Active' },
  { id: 'MEM-003', name: 'Rohan Patel', mobile: '9765432109', email: 'rohan.p@mail.com', address: 'Vijay Nagar, Jabalpur', joined: '2026-03-19', status: 'Active' },
  { id: 'MEM-004', name: 'Sneha Joshi', mobile: '9812345670', email: 'sneha.j@mail.com', address: 'Napier Town, Jabalpur', joined: '2026-04-11', status: 'Inactive' },
  { id: 'MEM-005', name: 'Vikram Singh', mobile: '9988776655', email: 'vikram.s@mail.com', address: 'Gwarighat, Jabalpur', joined: '2026-05-25', status: 'Active' },
];

const INITIAL_ISSUES = [
  { id: 'ISS-201', memberId: 'MEM-001', bookId: 'BK-101', issueDate: '2026-12-01', dueDate: '2026-12-15', returnDate: null, status: 'Overdue', fine: 50, finePaid: false },
  { id: 'ISS-202', memberId: 'MEM-002', bookId: 'BK-104', issueDate: '2026-12-10', dueDate: '2026-12-24', returnDate: null, status: 'Issued', fine: 0, finePaid: false },
  { id: 'ISS-203', memberId: 'MEM-003', bookId: 'BK-102', issueDate: '2026-11-20', dueDate: '2026-12-04', returnDate: '2026-12-08', status: 'Returned', fine: 40, finePaid: true },
  { id: 'ISS-204', memberId: 'MEM-005', bookId: 'BK-107', issueDate: '2026-12-02', dueDate: '2026-12-16', returnDate: null, status: 'Overdue', fine: 40, finePaid: false },
  { id: 'ISS-205', memberId: 'MEM-001', bookId: 'BK-103', issueDate: '2026-12-12', dueDate: '2026-12-26', returnDate: null, status: 'Issued', fine: 0, finePaid: false },
];

const MONTHLY_STATS = [
  { month: 'Jul', issued: 42, returned: 38, members: 18 },
  { month: 'Aug', issued: 58, returned: 50, members: 26 },
  { month: 'Sep', issued: 65, returned: 61, members: 31 },
  { month: 'Oct', issued: 74, returned: 68, members: 40 },
  { month: 'Nov', issued: 89, returned: 79, members: 47 },
  { month: 'Dec', issued: 96, returned: 84, members: 56 },
];

const PIE_COLORS = ['#7C8CFF', '#50D6D0', '#B69CFF', '#FBBF70', '#4ADEAA', '#FF7185'];

const loadSaved = (key, fallback) => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
    const checkMobile = () => typeof window !== 'undefined' && (window.innerWidth < 1024 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));
  const [isMobile, setIsMobile] = useState(checkMobile());

  const [darkMode, setDarkMode] = useState(() => loadSaved('aether_dark', true));
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  const [books, setBooks] = useState(() => loadSaved('aether_books', INITIAL_BOOKS));
  const [members, setMembers] = useState(() => loadSaved('aether_members', INITIAL_MEMBERS));
  const [issues, setIssues] = useState(() => loadSaved('aether_issues', INITIAL_ISSUES));
  const [settings, setSettings] = useState(() => loadSaved('aether_settings', {
    libraryName: 'Aether Library',
    finePerDay: 10,
    maxBorrowDays: 14,
    maxBooksPerMember: 3,
  }));

  const [globalSearch, setGlobalSearch] = useState('');
  const [bookView, setBookView] = useState('grid');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [toast, setToast] = useState(null);
  const [bookModal, setBookModal] = useState(null);
  const [memberModal, setMemberModal] = useState(null);
  const [issueForm, setIssueForm] = useState({ memberId: '', bookId: '', dueDate: '2027-01-03' });
  const [notifOpen, setNotifOpen] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => { localStorage.setItem('aether_books', JSON.stringify(books)); }, [books]);
  useEffect(() => { localStorage.setItem('aether_members', JSON.stringify(members)); }, [members]);
  useEffect(() => { localStorage.setItem('aether_issues', JSON.stringify(issues)); }, [issues]);
  useEffect(() => { localStorage.setItem('aether_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('aether_dark', JSON.stringify(darkMode)); }, [darkMode]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  // Palette helpers
  const bg = darkMode ? '#0B1020' : '#F2F5FC';
  const cardBg = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.82)';
  const cardBorder = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
  const textMain = darkMode ? '#F5F7FF' : '#0F172A';
  const textSub = darkMode ? '#9AA6BD' : '#475569';
  const inputBg = darkMode ? 'rgba(17,26,46,0.9)' : 'rgba(255,255,255,0.95)';

  const glassStyle = {
    background: cardBg,
    border: `1px solid ${cardBorder}`,
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    borderRadius: isMobile ? '18px' : '20px',
  };

  // Computed metrics
  const totalBooksCount = books.reduce((s, b) => s + Number(b.total), 0);
  const availableBooksCount = books.reduce((s, b) => s + Number(b.available), 0);
  const issuedCount = issues.filter(i => i.status === 'Issued' || i.status === 'Overdue').length;
  const overdueIssues = issues.filter(i => i.status === 'Overdue');
  const totalFineCollected = issues.filter(i => i.finePaid).reduce((s, i) => s + i.fine, 0);

  const categories = useMemo(() => ['All', ...new Set(books.map(b => b.category))], [books]);
  const categoryChartData = useMemo(() => {
    const map = {};
    books.forEach(b => { map[b.category] = (map[b.category] || 0) + b.total; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [books]);

  const filteredBooks = books.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(globalSearch.toLowerCase()) ||
      b.author.toLowerCase().includes(globalSearch.toLowerCase()) ||
      b.isbn.includes(globalSearch);
    const matchCat = categoryFilter === 'All' || b.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const filteredMembers = members.filter(m =>
    m.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
    m.id.toLowerCase().includes(globalSearch.toLowerCase()) ||
    m.mobile.includes(globalSearch)
  );

  // Actions
  const handleSaveBook = (e) => {
    e.preventDefault();
    const form = e.target;
    const newBook = {
      id: bookModal.id || `BK-${Math.floor(200 + Math.random() * 799)}`,
      title: form.title.value,
      author: form.author.value,
      isbn: form.isbn.value,
      category: form.category.value,
      publisher: form.publisher.value,
      year: Number(form.year.value),
      total: Number(form.total.value),
      available: Number(form.available.value),
      rack: form.rack.value,
      desc: form.desc.value,
      cover: bookModal.cover || makeCover(form.title.value, form.author.value, '#6366F1', '#06B6D4'),
    };
    if (bookModal.id) {
      setBooks(books.map(b => b.id === bookModal.id ? newBook : b));
      showToast('Book updated');
    } else {
      setBooks([newBook, ...books]);
      showToast('Book added');
    }
    setBookModal(null);
  };

  const handleDeleteBook = (id) => {
    setBooks(books.filter(b => b.id !== id));
    showToast('Book removed', 'warning');
  };

  const handleSaveMember = (e) => {
    e.preventDefault();
    const form = e.target;
    const m = {
      id: memberModal.id || `MEM-${Math.floor(100 + Math.random() * 899)}`,
      name: form.name.value,
      mobile: form.mobile.value,
      email: form.email.value,
      address: form.address.value,
      joined: memberModal.joined || new Date().toISOString().slice(0, 10),
      status: form.status.value,
    };
    if (memberModal.id) {
      setMembers(members.map(x => x.id === memberModal.id ? m : x));
      showToast('Member updated');
    } else {
      setMembers([m, ...members]);
      showToast('Member registered');
    }
    setMemberModal(null);
  };

  const handleIssueBook = (e) => {
    e.preventDefault();
    if (!issueForm.memberId || !issueForm.bookId) return showToast('Select member and book', 'warning');
    const book = books.find(b => b.id === issueForm.bookId);
    if (!book || book.available <= 0) return showToast('Book out of stock', 'danger');
    const newIssue = {
      id: `ISS-${Math.floor(300 + Math.random() * 699)}`,
      memberId: issueForm.memberId,
      bookId: issueForm.bookId,
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: issueForm.dueDate,
      returnDate: null,
      status: 'Issued',
      fine: 0,
      finePaid: false,
    };
    setIssues([newIssue, ...issues]);
    setBooks(books.map(b => b.id === book.id ? { ...b, available: b.available - 1 } : b));
    setIssueForm({ memberId: '', bookId: '', dueDate: '2027-01-03' });
    showToast('Book issued');
  };

  const handleReturnBook = (issue) => {
    const today = new Date();
    const due = new Date(issue.dueDate);
    const lateDays = Math.max(0, Math.floor((today - due) / (1000 * 60 * 60 * 24)));
    const fine = lateDays * settings.finePerDay;
    setIssues(issues.map(i => i.id === issue.id ? {
      ...i, returnDate: today.toISOString().slice(0, 10), status: 'Returned', fine, finePaid: fine === 0
    } : i));
    setBooks(books.map(b => b.id === issue.bookId ? { ...b, available: b.available + 1 } : b));
    showToast(fine > 0 ? `Returned (₹${fine} fine)` : 'Returned on time');
  };

  const handlePayFine = (issueId) => {
    setIssues(issues.map(i => i.id === issueId ? { ...i, finePaid: true } : i));
    showToast('Fine marked Paid');
  };

  const exportCSV = () => {
    const rows = [
      ['ID', 'Member', 'Book', 'Issue Date', 'Due Date', 'Status', 'Fine'],
      ...issues.map(i => [
        i.id,
        members.find(m => m.id === i.memberId)?.name || i.memberId,
        books.find(b => b.id === i.bookId)?.title || i.bookId,
        i.issueDate, i.dueDate, i.status, i.fine
      ])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'aether-library-report.csv';
    a.click();
    showToast('CSV exported');
  };

  const backupJSON = () => {
    const data = JSON.stringify({ books, members, issues, settings }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'aether-library-backup.json';
    a.click();
    showToast('Backup saved');
  };

  const restoreJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.books) setBooks(parsed.books);
        if (parsed.members) setMembers(parsed.members);
        if (parsed.issues) setIssues(parsed.issues);
        if (parsed.settings) setSettings(parsed.settings);
        showToast('Backup restored');
      } catch {
        showToast('Invalid file', 'danger');
      }
    };
    reader.readAsText(file);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'categories', label: 'Categories', icon: Tags },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'issue', label: 'Issue', icon: ArrowUpRight },
    { id: 'return', label: 'Return', icon: ArrowDownLeft },
    { id: 'overdue', label: 'Overdue', icon: AlertTriangle, badge: overdueIssues.length },
    { id: 'fines', label: 'Fines', icon: IndianRupee },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const mobileBottomNav = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'issue', label: 'Issue', icon: ArrowUpRight },
    { id: 'members', label: 'Members', icon: Users },
  ];

  const moreMenuItems = [
    { id: 'return', label: 'Return Books', icon: ArrowDownLeft },
    { id: 'overdue', label: 'Overdue Books', icon: AlertTriangle, badge: overdueIssues.length },
    { id: 'fines', label: 'Fine Management', icon: IndianRupee },
    { id: 'categories', label: 'Categories', icon: Tags },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings & Backup', icon: Settings },
  ];

  const kpiCards = [
    { label: 'Total Books', value: totalBooksCount, icon: BookOpen, color: '#7C8CFF', trend: '+12%' },
    { label: 'Available', value: availableBooksCount, icon: CheckCircle2, color: '#4ADEAA', trend: 'Stock' },
    { label: 'Issued', value: issuedCount, icon: ArrowUpRight, color: '#50D6D0', trend: '+8%' },
    { label: 'Members', value: members.length, icon: Users, color: '#B69CFF', trend: 'Active' },
    { label: 'Overdue', value: overdueIssues.length, icon: AlertTriangle, color: '#FF7185', trend: 'Alert' },
    { label: 'Fine Paid', value: `₹${totalFineCollected}`, icon: IndianRupee, color: '#FBBF70', trend: 'Total' },
  ];

  const openTab = (id) => {
    setActiveTab(id);
    setMoreSheetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: bg,
      color: textMain,
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      position: 'relative',
      overflowX: 'hidden',
      transition: 'all 0.25s ease',
    }}>
      {/* Ambient Background Glows */}
      <div style={{ position: 'fixed', top: '-120px', left: '-120px', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,140,255,0.22), transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-120px', right: '-100px', width: '380px', height: '380px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(80,214,208,0.18), transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: isMobile ? 16 : 'auto', bottom: isMobile ? 'auto' : 24, left: isMobile ? '50%' : 'auto', right: isMobile ? 'auto' : 24,
          transform: isMobile ? 'translateX(-50%)' : 'none', zIndex: 1000,
          padding: '10px 18px', borderRadius: '99px',
          background: toast.type === 'danger' ? '#FF7185' : toast.type === 'warning' ? '#FBBF70' : '#4ADEAA',
          color: '#0B1020', fontWeight: 700, fontSize: 13,
          boxShadow: '0 10px 28px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap'
        }}>
          <Check size={15} /> {toast.msg}
        </div>
      )}

      <div style={{ display: 'flex', position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        {/* Desktop Sidebar ONLY */}
        {!isMobile && (
          <aside style={{
            width: sidebarOpen ? 245 : 76, minWidth: sidebarOpen ? 245 : 76,
            padding: '20px 12px', margin: '14px', ...glassStyle,
            display: 'flex', flexDirection: 'column', position: 'sticky', top: 14,
            height: 'calc(100vh - 28px)', transition: 'all 0.25s ease',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B1020' }}>
                  <BookMarked size={20} />
                </div>
                {sidebarOpen && <span style={{ fontWeight: 700, fontSize: 17 }}>{settings.libraryName}</span>}
              </div>
              <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'transparent', border: 'none', color: textSub, cursor: 'pointer' }}>
                {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
            </div>
            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, overflowY: 'auto' }}>
              {navItems.map(item => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button key={item.id} onClick={() => openTab(item.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderRadius: 13, border: 'none', cursor: 'pointer',
                    background: active ? 'linear-gradient(135deg, rgba(124,140,255,0.28), rgba(80,214,208,0.18))' : 'transparent',
                    color: active ? (darkMode ? '#fff' : '#0F172A') : textSub,
                    fontWeight: active ? 600 : 500, fontSize: 14, justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  }}>
                    <Icon size={18} style={{ color: active ? '#7C8CFF' : textSub }} />
                    {sidebarOpen && <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>}
                    {sidebarOpen && item.badge > 0 && (
                      <span style={{ background: '#FF7185', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 99 }}>{item.badge}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main style={{ flex: 1, padding: isMobile ? '12px 12px 96px' : '14px 20px 40px 6px', minWidth: 0 }}>
          {/* Mobile App Top Bar */}
          {isMobile ? (
            <header style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B1020' }}>
                    <BookMarked size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{settings.libraryName}</div>
                    <div style={{ fontSize: 11, color: textSub }}>Smart Library App</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
                  <button onClick={() => setNotifOpen(!notifOpen)} style={{ ...glassStyle, borderRadius: 12, color: textMain, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
                    <Bell size={18} />
                    {overdueIssues.length > 0 && <span style={{ position: 'absolute', top: 7, right: 8, width: 7, height: 7, borderRadius: '50%', background: '#FF7185' }} />}
                  </button>
                  <button onClick={() => setDarkMode(!darkMode)} style={{ ...glassStyle, borderRadius: 12, color: textMain, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  {notifOpen && (
                    <div style={{ ...glassStyle, background: darkMode ? '#111A2E' : '#fff', position: 'fixed', top: 64, right: 12, width: 270, padding: 14, zIndex: 150, boxShadow: '0 20px 45px rgba(0,0,0,0.5)' }}>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Overdue Alerts</div>
                      {overdueIssues.length === 0 ? <div style={{ fontSize: 13, color: textSub }}>No overdue books!</div> : overdueIssues.map(o => (
                        <div key={o.id} style={{ padding: 8, borderRadius: 10, background: 'rgba(255,113,133,0.14)', marginBottom: 6, fontSize: 12 }}>
                          <strong>{books.find(b => b.id === o.bookId)?.title}</strong> — {members.find(m => m.id === o.memberId)?.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: textSub }} />
                <input value={globalSearch} onChange={e => setGlobalSearch(e.target.value)} placeholder="Search books, members, ISBN..."
                  style={{ width: '100%', padding: '11px 14px 11px 40px', borderRadius: 14, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
              </div>
            </header>
          ) : (
            <header style={{ ...glassStyle, padding: '12px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
                <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: textSub }} />
                <input value={globalSearch} onChange={e => setGlobalSearch(e.target.value)} placeholder="Search books, members, ISBN..."
                  style={{ width: '100%', padding: '9px 14px 9px 36px', borderRadius: 12, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button onClick={() => setDarkMode(!darkMode)} style={{ background: 'transparent', border: `1px solid ${cardBorder}`, color: textMain, borderRadius: 12, padding: 9, cursor: 'pointer' }}>
                  {darkMode ? <Sun size={17} /> : <Moon size={17} />}
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px 4px 4px', borderRadius: 14, border: `1px solid ${cardBorder}` }}>
                  <div style={{ width: 30, height: 30, borderRadius: 10, background: 'linear-gradient(135deg,#7C8CFF,#B69CFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, color: '#0B1020' }}>AM</div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Admin</span>
                </div>
              </div>
            </header>
          )}

          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ ...glassStyle, padding: isMobile ? 16 : 24, display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'stretch' : 'center', gap: 12 }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: isMobile ? 21 : 26, fontWeight: 700 }}>Welcome back, Admin</h1>
                  <p style={{ margin: '4px 0 0', color: textSub, fontSize: 13 }}>Sun, 20 Dec 2026 • Library Overview</p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={() => setBookModal({})} style={{ flex: isMobile ? 1 : 'none', padding: '11px 16px', borderRadius: 13, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <Plus size={17} /> Add Book
                  </button>
                  <button onClick={() => openTab('issue')} style={{ flex: isMobile ? 1 : 'none', padding: '11px 16px', borderRadius: 13, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                    Issue Book
                  </button>
                </div>
              </div>

              {/* 2-Column Mobile KPI Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 12 }}>
                {kpiCards.map(k => {
                  const Icon = k.icon;
                  return (
                    <div key={k.label} style={{ ...glassStyle, padding: isMobile ? 14 : 18 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <div style={{ width: 34, height: 34, borderRadius: 10, background: `${k.color}22`, color: k.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={17} />
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 700, color: k.color, background: `${k.color}18`, padding: '3px 7px', borderRadius: 99 }}>{k.trend}</span>
                      </div>
                      <div style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800 }}>{k.value}</div>
                      <div style={{ fontSize: 12, color: textSub, marginTop: 2 }}>{k.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Charts */}
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 14 }}>
                <div style={{ ...glassStyle, padding: 16 }}>
                  <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>Monthly Issue & Return</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={MONTHLY_STATS}>
                      <CartesianGrid strokeDasharray="3 3" stroke={cardBorder} />
                      <XAxis dataKey="month" stroke={textSub} fontSize={11} />
                      <YAxis stroke={textSub} fontSize={11} width={28} />
                      <Tooltip contentStyle={{ background: '#111A2E', border: `1px solid ${cardBorder}`, borderRadius: 10, color: '#fff', fontSize: 12 }} />
                      <Area type="monotone" dataKey="issued" stroke="#7C8CFF" fill="rgba(124,140,255,0.25)" strokeWidth={2.5} />
                      <Area type="monotone" dataKey="returned" stroke="#50D6D0" fill="rgba(80,214,208,0.2)" strokeWidth={2.5} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div style={{ ...glassStyle, padding: 16 }}>
                  <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>Popular Categories</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={categoryChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={74} paddingAngle={4}>
                        {categoryChartData.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#111A2E', border: `1px solid ${cardBorder}`, borderRadius: 10, color: '#fff', fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* BOOKS COLLECTION */}
          {activeTab === 'books' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>Books ({filteredBooks.length})</h2>
                <div style={{ display: 'flex', gap: 8 }}>
                  <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
                    style={{ padding: '8px 10px', borderRadius: 10, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, fontSize: 13 }}>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <button onClick={() => setBookModal({})} style={{ padding: '8px 14px', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Plus size={15} /> Add
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(210px, 1fr))', gap: 12 }}>
                {filteredBooks.map(book => (
                  <div key={book.id} style={{ ...glassStyle, padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <img src={book.cover} alt={book.title} style={{ width: '100%', height: isMobile ? 165 : 210, objectFit: 'cover', borderRadius: 12 }} />
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 10, color: '#50D6D0', fontWeight: 700 }}>{book.category}</span>
                        <span style={{ fontSize: 10, fontWeight: 700, color: book.available > 0 ? '#4ADEAA' : '#FF7185' }}>{book.available}/{book.total}</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 13, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{book.title}</div>
                      <div style={{ fontSize: 11, color: textSub }}>{book.author}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                      <button onClick={() => setBookModal(book)} style={{ flex: 1, padding: '7px', borderRadius: 9, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, cursor: 'pointer' }}><Edit2 size={13} /></button>
                      <button onClick={() => handleDeleteBook(book.id)} style={{ flex: 1, padding: '7px', borderRadius: 9, border: 'none', background: 'rgba(255,113,133,0.14)', color: '#FF7185', cursor: 'pointer' }}><Trash2 size={13} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {activeTab === 'categories' && (
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
              {categoryChartData.map((c, idx) => (
                <div key={c.name} style={{ ...glassStyle, padding: 18 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: `${PIE_COLORS[idx % PIE_COLORS.length]}22`, color: PIE_COLORS[idx % PIE_COLORS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                    <Tags size={18} />
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{c.name}</div>
                  <div style={{ color: textSub, fontSize: 13, marginTop: 2 }}>{c.value} copies</div>
                </div>
              ))}
            </div>
          )}

          {/* MEMBERS (Mobile Card List) */}
          {activeTab === 'members' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>Members ({filteredMembers.length})</h2>
                <button onClick={() => setMemberModal({})} style={{ padding: '9px 14px', borderRadius: 11, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Plus size={15} /> Add
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filteredMembers.map(m => (
                  <div key={m.id} style={{ ...glassStyle, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                      <div style={{ width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg, rgba(124,140,255,0.28), rgba(182,156,255,0.25))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#7C8CFF', flexShrink: 0 }}>
                        {m.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{m.name}</div>
                        <div style={{ fontSize: 12, color: textSub }}>{m.id} • {m.mobile}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: m.status === 'Active' ? 'rgba(74,222,170,0.18)' : 'rgba(255,113,133,0.18)', color: m.status === 'Active' ? '#4ADEAA' : '#FF7185' }}>{m.status}</span>
                      <button onClick={() => setMemberModal(m)} style={{ padding: 7, borderRadius: 9, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, cursor: 'pointer' }}><Edit2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ISSUE BOOKS */}
          {activeTab === 'issue' && (
            <div style={{ ...glassStyle, padding: 20, maxWidth: 520 }}>
              <h2 style={{ margin: '0 0 16px', fontSize: 20 }}>Issue a Book</h2>
              <form onSubmit={handleIssueBook} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 13, color: textSub }}>Select Member</label>
                  <select value={issueForm.memberId} onChange={e => setIssueForm({ ...issueForm, memberId: e.target.value })}
                    style={{ width: '100%', padding: 12, borderRadius: 12, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, marginTop: 6, fontSize: 14 }}>
                    <option value="">-- Choose Member --</option>
                    {members.map(m => <option key={m.id} value={m.id}>{m.name} ({m.id})</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, color: textSub }}>Select Book</label>
                  <select value={issueForm.bookId} onChange={e => setIssueForm({ ...issueForm, bookId: e.target.value })}
                    style={{ width: '100%', padding: 12, borderRadius: 12, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, marginTop: 6, fontSize: 14 }}>
                    <option value="">-- Choose Book --</option>
                    {books.filter(b => b.available > 0).map(b => <option key={b.id} value={b.id}>{b.title} ({b.available} left)</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, color: textSub }}>Due Date</label>
                  <input type="date" value={issueForm.dueDate} onChange={e => setIssueForm({ ...issueForm, dueDate: e.target.value })}
                    style={{ width: '100%', padding: 12, borderRadius: 12, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, marginTop: 6, fontSize: 14, boxSizing: 'border-box' }} />
                </div>
                <button type="submit" style={{ padding: 13, borderRadius: 13, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginTop: 4 }}>
                  Confirm Issue
                </button>
              </form>
            </div>
          )}

          {/* RETURN / OVERDUE / FINES (Mobile Card List) */}
          {(activeTab === 'return' || activeTab === 'overdue' || activeTab === 'fines') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>
                {activeTab === 'return' ? 'Return Books' : activeTab === 'overdue' ? 'Overdue Books' : 'Fine Management'}
              </h2>
              {issues.filter(i => activeTab === 'overdue' ? i.status === 'Overdue' : activeTab === 'fines' ? i.fine > 0 : true).map(i => (
                <div key={i.id} style={{ ...glassStyle, padding: 15, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{books.find(b => b.id === i.bookId)?.title || i.bookId}</div>
                      <div style={{ fontSize: 13, color: textSub, marginTop: 2 }}>{members.find(m => m.id === i.memberId)?.name || i.memberId} • Due {i.dueDate}</div>
                    </div>
                    <span style={{ padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 700,
                      background: i.status === 'Returned' ? 'rgba(74,222,170,0.18)' : i.status === 'Overdue' ? 'rgba(255,113,133,0.18)' : 'rgba(124,140,255,0.18)',
                      color: i.status === 'Returned' ? '#4ADEAA' : i.status === 'Overdue' ? '#FF7185' : '#7C8CFF' }}>
                      {i.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Fine: ₹{i.fine} {i.fine > 0 ? (i.finePaid ? '(Paid)' : '(Unpaid)') : ''}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {i.status !== 'Returned' && (
                        <button onClick={() => handleReturnBook(i)} style={{ padding: '7px 14px', borderRadius: 10, border: 'none', background: '#50D6D0', color: '#0B1020', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Return</button>
                      )}
                      {i.fine > 0 && !i.finePaid && (
                        <button onClick={() => handlePayFine(i.id)} style={{ padding: '7px 14px', borderRadius: 10, border: 'none', background: '#FBBF70', color: '#0B1020', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Mark Paid</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REPORTS */}
          {activeTab === 'reports' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ ...glassStyle, padding: 18 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 20 }}>Reports & Export</h2>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={exportCSV} style={{ flex: 1, padding: '11px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <Download size={16} /> CSV
                  </button>
                  <button onClick={() => window.print()} style={{ flex: 1, padding: '11px', borderRadius: 12, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <Printer size={16} /> Print
                  </button>
                </div>
              </div>
              <div style={{ ...glassStyle, padding: 16 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>Membership Growth</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={MONTHLY_STATS}>
                    <CartesianGrid strokeDasharray="3 3" stroke={cardBorder} />
                    <XAxis dataKey="month" stroke={textSub} fontSize={11} />
                    <YAxis stroke={textSub} fontSize={11} width={28} />
                    <Tooltip contentStyle={{ background: '#111A2E', border: `1px solid ${cardBorder}`, borderRadius: 10, color: '#fff' }} />
                    <Bar dataKey="members" fill="#B69CFF" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div style={{ ...glassStyle, padding: 20, maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>Settings & Backup</h2>
              <div>
                <label style={{ fontSize: 13, color: textSub }}>Library Name</label>
                <input value={settings.libraryName} onChange={e => setSettings({ ...settings, libraryName: e.target.value })}
                  style={{ width: '100%', padding: 11, borderRadius: 12, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, marginTop: 6, boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: 13, color: textSub }}>Fine Per Day (₹)</label>
                <input type="number" value={settings.finePerDay} onChange={e => setSettings({ ...settings, finePerDay: Number(e.target.value) })}
                  style={{ width: '100%', padding: 11, borderRadius: 12, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain, marginTop: 6, boxSizing: 'border-box' }} />
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                <button onClick={backupJSON} style={{ flex: 1, padding: 12, borderRadius: 12, border: 'none', background: '#7C8CFF', color: '#0B1020', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Download size={16} /> Backup
                </button>
                <button onClick={() => fileInputRef.current?.click()} style={{ flex: 1, padding: 12, borderRadius: 12, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Upload size={16} /> Restore
                </button>
                <input ref={fileInputRef} type="file" accept=".json" onChange={restoreJSON} style={{ display: 'none' }} />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      {isMobile && (
        <nav style={{
          position: 'fixed', bottom: 10, left: 10, right: 10, zIndex: 90,
          background: darkMode ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.92)',
          border: `1px solid ${cardBorder}`,
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 22, padding: '8px 6px',
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
          boxShadow: '0 12px 36px rgba(0,0,0,0.45)',
        }}>
          {mobileBottomNav.map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => openTab(item.id)} style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '4px 0',
                color: active ? '#7C8CFF' : textSub,
              }}>
                <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                <span style={{ fontSize: 10, fontWeight: active ? 700 : 500 }}>{item.label}</span>
              </button>
            );
          })}
          <button onClick={() => setMoreSheetOpen(true)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '4px 0',
            color: ['return', 'overdue', 'fines', 'categories', 'reports', 'settings'].includes(activeTab) ? '#7C8CFF' : textSub,
            position: 'relative',
          }}>
            <MoreHorizontal size={20} />
            {overdueIssues.length > 0 && <span style={{ position: 'absolute', top: 2, right: 16, width: 7, height: 7, borderRadius: '50%', background: '#FF7185' }} />}
            <span style={{ fontSize: 10, fontWeight: 500 }}>More</span>
          </button>
        </nav>
      )}

      {/* Mobile "More" Bottom Sheet */}
      {isMobile && moreSheetOpen && (
        <div onClick={() => setMoreSheetOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 180, display: 'flex', alignItems: 'flex-end' }}>
          <div onClick={e => e.stopPropagation()} style={{
            width: '100%', background: darkMode ? '#111A2E' : '#fff',
            borderTopLeftRadius: 24, borderTopRightRadius: 24,
            borderTop: `1px solid ${cardBorder}`, padding: '16px 16px 28px',
          }}>
            <div style={{ width: 40, height: 4, borderRadius: 99, background: cardBorder, margin: '0 auto 16px' }} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {moreMenuItems.map(item => {
                const Icon = item.icon;
                return (
                  <button key={item.id} onClick={() => openTab(item.id)} style={{
                    ...glassStyle, padding: '14px 12px', display: 'flex', alignItems: 'center', gap: 10,
                    color: activeTab === item.id ? '#7C8CFF' : textMain, cursor: 'pointer', fontSize: 13, fontWeight: 600,
                  }}>
                    <Icon size={18} />
                    <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
                    {item.badge > 0 && <span style={{ background: '#FF7185', color: '#fff', fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 99 }}>{item.badge}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Book Modal */}
      {bookModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
          <form onSubmit={handleSaveBook} style={{ ...glassStyle, background: darkMode ? '#111A2E' : '#fff', padding: 20, width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 10, maxHeight: '88vh', overflowY: 'auto' }}>
            <h3 style={{ margin: '0 0 6px' }}>{bookModal.id ? 'Edit Book' : 'Add New Book'}</h3>
            <input name="title" required defaultValue={bookModal.title} placeholder="Book Title" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="author" required defaultValue={bookModal.author} placeholder="Author" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="isbn" defaultValue={bookModal.isbn} placeholder="ISBN" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="category" required defaultValue={bookModal.category || 'Technology'} placeholder="Category" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="publisher" defaultValue={bookModal.publisher} placeholder="Publisher" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <input name="year" type="number" defaultValue={bookModal.year || 2026} placeholder="Year" style={{ flex: 1, padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
              <input name="rack" defaultValue={bookModal.rack || 'A-01'} placeholder="Rack" style={{ flex: 1, padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input name="total" type="number" defaultValue={bookModal.total || 5} placeholder="Total" style={{ flex: 1, padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
              <input name="available" type="number" defaultValue={bookModal.available ?? 5} placeholder="Available" style={{ flex: 1, padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            </div>
            <textarea name="desc" defaultValue={bookModal.desc} placeholder="Description" rows={2} style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button type="button" onClick={() => setBookModal(null)} style={{ flex: 1, padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ flex: 1, padding: 11, borderRadius: 11, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, cursor: 'pointer' }}>Save</button>
            </div>
          </form>
        </div>
      )}

      {/* Member Modal */}
      {memberModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
          <form onSubmit={handleSaveMember} style={{ ...glassStyle, background: darkMode ? '#111A2E' : '#fff', padding: 20, width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={{ margin: '0 0 6px' }}>{memberModal.id ? 'Edit Member' : 'Register Member'}</h3>
            <input name="name" required defaultValue={memberModal.name} placeholder="Full Name" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="mobile" required defaultValue={memberModal.mobile} placeholder="Mobile Number" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="email" defaultValue={memberModal.email} placeholder="Email" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <input name="address" defaultValue={memberModal.address} placeholder="Address" style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }} />
            <select name="status" defaultValue={memberModal.status || 'Active'} style={{ padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: inputBg, color: textMain }}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button type="button" onClick={() => setMemberModal(null)} style={{ flex: 1, padding: 11, borderRadius: 11, border: `1px solid ${cardBorder}`, background: 'transparent', color: textMain, cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ flex: 1, padding: 11, borderRadius: 11, border: 'none', background: 'linear-gradient(135deg,#7C8CFF,#50D6D0)', color: '#0B1020', fontWeight: 700, cursor: 'pointer' }}>Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
