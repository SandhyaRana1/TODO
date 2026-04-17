import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { logoutRequest } from '../../store/slices/authSlice';
import { RootState } from '../../store';

const navIcons: Record<string, string> = {
  '/dashboard/tasks':  '📋',
  '/dashboard/groups': '🗂️',
  '/dashboard/users':  '👥',
};

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);

  const navItems = [
    { label: 'Tasks',  path: '/dashboard/tasks' },
    ...(user?.role === 'admin' ? [
      { label: 'Groups', path: '/dashboard/groups' },
      { label: 'Team',   path: '/dashboard/users' },
    ] : []),
  ];

  const isActive = (path: string) => {
    if (path === '/dashboard/groups') return location.pathname.startsWith('/dashboard/groups');
    return location.pathname === path;
  };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || '?';

  return (
    <aside style={s.sidebar}>
      {/* Brand */}
      <div style={s.brand}>
        <div style={s.brandIcon}>⊞</div>
        <div>
          <div style={s.brandName}>Workspace</div>
          <div style={s.brandSub}>Focused Editorial</div>
        </div>
      </div>

      {/* New Task CTA */}
      <button style={s.newTaskBtn} onClick={() => navigate('/dashboard/tasks')}>
        <span style={{ fontSize: '16px', lineHeight: 1 }}>+</span>
        <span>New Task</span>
      </button>

      {/* Nav */}
      <nav style={s.nav}>
        {navItems.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              ...s.navItem,
              ...(isActive(item.path) ? s.navItemActive : {}),
            }}
          >
            <span style={s.navIcon}>{navIcons[item.path]}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Bottom section */}
      <div style={s.bottom}>
        <button style={s.settingsBtn}>
          <span>⚙</span> Settings
        </button>
        <button style={s.settingsBtn}>
          <span>?</span> Help
        </button>
        <div style={s.divider} />
        <div style={s.userRow}>
          <div style={s.avatar}>{initials}</div>
          <div style={s.userInfo}>
            <div style={s.userName}>{user?.name || 'User'}</div>
            <div style={s.userRole}>{user?.role}</div>
          </div>
          <button style={s.logoutBtn} onClick={() => { dispatch(logoutRequest()); navigate('/login'); }} title="Logout">
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

const s: Record<string, React.CSSProperties> = {
  sidebar: {
    width: '220px',
    minHeight: '100vh',
    background: '#ffffff',
    borderRight: '1px solid #e2e2ee',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px 12px',
    position: 'fixed',
    top: 0,
    left: 0,
    fontFamily: "'DM Sans', sans-serif",
    gap: '4px',
    zIndex: 100,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '4px 8px 16px',
    borderBottom: '1px solid #f0f0f8',
    marginBottom: '8px',
  },
  brandIcon: {
    width: 34,
    height: 34,
    background: '#1e1b4b',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: '#fff',
    flexShrink: 0,
  },
  brandName: {
    fontFamily: "'Bricolage Grotesque', sans-serif",
    fontWeight: 700,
    fontSize: '14px',
    color: '#0f0e2a',
    lineHeight: 1.2,
  },
  brandSub: {
    fontSize: '10px',
    color: '#9494aa',
    letterSpacing: '0.3px',
  },
  newTaskBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    padding: '10px 14px',
    background: '#1e1b4b',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    marginBottom: '8px',
    fontFamily: "'DM Sans', sans-serif",
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '9px 12px',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#6b6b85',
    cursor: 'pointer',
    textAlign: 'left' as const,
    fontFamily: "'DM Sans', sans-serif",
  },
  navItemActive: {
    background: '#eef2ff',
    color: '#3730a3',
    fontWeight: 600,
  },
  navIcon: { fontSize: '15px', width: '20px', textAlign: 'center' as const },
  bottom: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    paddingTop: '8px',
  },
  settingsBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '9px 12px',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#6b6b85',
    cursor: 'pointer',
    textAlign: 'left' as const,
    fontFamily: "'DM Sans', sans-serif",
  },
  divider: {
    height: '1px',
    background: '#f0f0f8',
    margin: '8px 0',
  },
  userRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px',
    borderRadius: '10px',
    background: '#f8f8fc',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: '#1e1b4b',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    flexShrink: 0,
  },
  userInfo: { flex: 1, overflow: 'hidden' },
  userName: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#0f0e2a',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  userRole: {
    fontSize: '10px',
    color: '#9494aa',
    textTransform: 'capitalize',
  },
  logoutBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    padding: '4px',
    borderRadius: '4px',
    flexShrink: 0,
  },
};

export default Sidebar;