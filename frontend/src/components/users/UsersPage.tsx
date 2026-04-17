import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UserList from './UserList';
import UserForm from './UserForm';
import { RootState } from '../../store';
import { fetchUsersRequest, createUserRequest } from '../../store/slices/userSlice';

const UsersPage = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state: RootState) => state.users);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { dispatch(fetchUsersRequest()); }, [dispatch]);

  const handleCreate = (data: { email: string; password: string; full_name: string; role: string }) => {
    dispatch(createUserRequest(data));
    setShowForm(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Page header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1px', color: '#9494aa', marginBottom: '4px' }}>ADMIN</div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '32px', fontWeight: 700, color: '#0f0e2a', letterSpacing: '-0.6px', lineHeight: 1.1, marginBottom: '6px' }}>
            Team Management
          </h1>
          <p style={{ fontSize: '13px', color: '#6b6b85' }}>
            {users.length} member{users.length !== 1 ? 's' : ''} in your workspace
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '10px 18px', background: '#1e1b4b', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", flexShrink: 0 }}
        >
          {showForm ? '✕ Cancel' : '+ Add User'}
        </button>
      </div>

      {showForm && <UserForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#9494aa' }}>Loading team…</div>
      ) : (
        <UserList users={users} />
      )}
    </div>
  );
};

export default UsersPage;