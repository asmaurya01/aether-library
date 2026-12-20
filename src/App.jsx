import React, { useState, useMemo, useRef } from 'react';
import {
  LayoutDashboard, BookOpen, Tags, Users, ArrowUpRight, ArrowDownLeft,
  AlertTriangle, IndianRupee, BarChart3, Settings, Search, Bell, Sun, Moon,
  Plus, Edit2, Trash2, Eye, Download, Upload, X, Check, Menu, ChevronLeft,
  ChevronRight, Grid, List, Filter, Calendar, Clock, Shield, BookMarked,
  TrendingUp, Printer, CheckCircle2, XCircle, Sparkles, LogOut, User
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

// Inline SVG Gradient Book Covers (so everything loads cleanly offline/in APK)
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
  { id: 'MEM-002', name: 'Priya Verma', mobile: '9823456781', email: 'priya.v@mail.com', address: 'Wright Town, Jabalpur', joined: '2026-02
