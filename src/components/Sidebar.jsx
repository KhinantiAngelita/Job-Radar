import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const NAV_ITEMS = [
  { to: '/', label: 'Ringkasan', code: '00' },
  { to: '/skill', label: 'Skill & Kompetensi', code: '01' },
  { to: '/kompetitivitas', label: 'Kompetitivitas', code: '02' },
  { to: '/gaji', label: 'Benchmark Gaji', code: '03' },
  { to: '/waktu', label: 'Waktu Melamar', code: '04' },
  { to: '/rekomendasi', label: 'Rekomendasi Untukmu', code: '05' },
  { to: '/rekomendasi-bisnis', label: 'Rekomendasi Bisnis', code: '06' },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Buka menu navigasi">
        <span className="pulse-dot" />
        <span>{open ? 'Tutup' : 'Menu'}</span>
      </button>

      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <div className="sidebar__logo">
            <span className="pulse-dot" />
          </div>
          <div>
            <div className="sidebar__brand-name">JobRadar</div>
            <div className="sidebar__brand-sub mono">linkedin.signal/2023–24</div>
          </div>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
            >
              <span className="sidebar__link-code mono">{item.code}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__footer-line" />
          <p className="mono">123.848 lowongan</p>
          <p className="mono">Kelompok 8 · IPB 2026</p>
        </div>
      </aside>

      <style>{`
        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: var(--sidebar-w);
          height: 100vh;
          background: var(--bg-raised);
          border-right: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          padding: 28px 20px;
          z-index: 100;
        }
        .sidebar__brand {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 40px;
          padding: 0 4px;
        }
        .sidebar__logo {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--signal-glow);
          border: 1px solid var(--signal-dim);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .sidebar__brand-name {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .sidebar__brand-sub {
          font-size: 10px;
          color: var(--text-faint);
          letter-spacing: 0.02em;
        }
        .sidebar__nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }
        .sidebar__link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          border-radius: var(--radius-sm);
          color: var(--text-dim);
          font-size: 14px;
          font-weight: 500;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .sidebar__link:hover {
          background: var(--bg-card);
          color: var(--text);
        }
        .sidebar__link--active {
          background: var(--signal-glow);
          color: var(--signal);
        }
        .sidebar__link-code {
          font-size: 11px;
          color: var(--text-faint);
          width: 18px;
        }
        .sidebar__link--active .sidebar__link-code {
          color: var(--signal-dim);
        }
        .sidebar__footer {
          padding: 0 4px;
        }
        .sidebar__footer-line {
          height: 1px;
          background: var(--line);
          margin-bottom: 14px;
        }
        .sidebar__footer p {
          font-size: 10px;
          color: var(--text-faint);
          margin: 0 0 4px 0;
          letter-spacing: 0.02em;
        }
        .mobile-toggle {
          display: none;
        }

        @media (max-width: 880px) {
          .mobile-toggle {
            display: flex;
            align-items: center;
            gap: 10px;
            position: fixed;
            top: 16px;
            left: 16px;
            z-index: 200;
            background: var(--bg-raised);
            border: 1px solid var(--line);
            border-radius: 999px;
            padding: 10px 16px;
            color: var(--text);
            font-size: 13px;
            font-weight: 600;
          }
          .sidebar {
            transform: translateX(-100%);
            transition: transform 0.25s ease;
            width: min(280px, 80vw);
          }
          .sidebar--open {
            transform: translateX(0);
            box-shadow: 20px 0 60px rgba(0,0,0,0.5);
          }
        }
      `}</style>
    </>
  );
}
