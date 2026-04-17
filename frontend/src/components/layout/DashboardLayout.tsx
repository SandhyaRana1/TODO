import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const DashboardLayout = () => {
  const { token, user } = useSelector((state: RootState) => state.auth);

  if (!token) return <Navigate to="/login" />;

  return (
    <div style={s.root}>
      <Sidebar />
      <div style={s.main}>
        {/* Top bar */}
        <header style={s.topbar}>
          <div style={s.searchWrap}>
            <span style={s.searchIcon}>🔍</span>
            <input style={s.search} placeholder="Search tasks, projects, or people…" />
          </div>
          <div style={s.topRight}>
            <button style={s.iconBtn} title="Notifications">🔔</button>
            <div style={s.topAvatar}>
              {user?.name?.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || '?'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={s.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const s: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f4f4fa',
    fontFamily: "'DM Sans', sans-serif",
  },
  main: {
    marginLeft: '220px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  topbar: {
    height: '58px',
    background: '#ffffff',
    borderBottom: '1px solid #e2e2ee',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 28px',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  searchWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#f0f0f8',
    borderRadius: '10px',
    padding: '8px 14px',
    width: '320px',
  },
  searchIcon: { fontSize: '14px', opacity: 0.5 },
  search: {
    border: 'none',
    background: 'transparent',
    outline: 'none',
    fontSize: '13px',
    color: '#4b4b63',
    width: '100%',
    fontFamily: "'DM Sans', sans-serif",
  },
  topRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: '#f0f0f8',
    border: 'none',
    cursor: 'pointer',
    fontSize: '15px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topAvatar: {
    width: 34,
    height: 34,
    borderRadius: '50%',
    background: '#1e1b4b',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  content: {
    padding: '32px 28px',
    flex: 1,
  },
};

export default DashboardLayout;