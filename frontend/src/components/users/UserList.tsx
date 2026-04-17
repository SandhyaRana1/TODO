import { useDispatch } from 'react-redux';
import { deleteUserRequest, User } from '../../store/slices/userSlice';

interface Props { users: User[]; }

const AVATAR_COLORS = ['#1e1b4b','#3730a3','#4f46e5','#0369a1','#065f46','#92400e'];

const UserList = ({ users }: Props) => {
  const dispatch = useDispatch();

  if (users.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', background: '#fff', borderRadius: '14px', border: '1px solid #e2e2ee' }}>
        <div style={{ fontSize: '28px', marginBottom: '10px' }}>👥</div>
        <div style={{ fontWeight: 600, color: '#4b4b63', marginBottom: '4px' }}>No users yet</div>
        <div style={{ fontSize: '13px', color: '#9494aa' }}>Click "+ Add User" to create one.</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {users.map((user, idx) => (
        <div key={user.id} style={{
          background: '#fff', border: '1px solid #e2e2ee', borderRadius: '12px',
          padding: '14px 18px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: '12px',
          boxShadow: '0 1px 3px rgba(15,14,42,0.04)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
              background: AVATAR_COLORS[idx % AVATAR_COLORS.length],
              color: '#fff', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontWeight: 700, fontSize: '14px',
            }}>
              {user.full_name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#0f0e2a', lineHeight: 1.3 }}>
                {user.full_name || '—'}
              </div>
              <div style={{ fontSize: '12px', color: '#6b6b85', marginTop: '1px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.email}
              </div>
              <div style={{ fontSize: '11px', color: '#c4c4d4', marginTop: '2px' }}>
                Joined {new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <span style={{
              fontSize: '10px', fontWeight: 700, padding: '3px 10px', borderRadius: '99px',
              background: user.role === 'admin' ? '#dbeafe' : '#dcfce7',
              color: user.role === 'admin' ? '#1d4ed8' : '#15803d',
              letterSpacing: '0.3px',
            }}>
              {user.role === 'admin' ? '🛡 admin' : '👤 user'}
            </span>
            <button
              onClick={() => { if (window.confirm(`Delete ${user.full_name || user.email}?`)) dispatch(deleteUserRequest(user.id)); }}
              style={{
                background: 'none', border: '1px solid #fca5a5', color: '#dc2626',
                padding: '5px 10px', borderRadius: '6px', cursor: 'pointer',
                fontSize: '12px', fontFamily: "'DM Sans', sans-serif",
              }}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;