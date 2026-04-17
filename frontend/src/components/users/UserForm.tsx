// ─── UserForm.tsx ────────────────────────────────────────────────────────────
import { useState } from 'react';

interface Props {
  onSubmit: (data: { email: string; password: string; full_name: string; role: string }) => void;
  onCancel: () => void;
}

export const UserForm = ({ onSubmit, onCancel }: Props) => {
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!form.email.trim() || !form.password.trim()) { setError('Email and password are required.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError('');
    onSubmit(form);
  };

  const input: React.CSSProperties = {
    width: '100%', padding: '10px 14px', background: '#f4f4fa',
    border: '1.5px solid transparent', borderRadius: '8px', fontSize: '13px',
    color: '#0f0e2a', outline: 'none', boxSizing: 'border-box', fontFamily: "'DM Sans', sans-serif",
  };

  const fieldLabel: React.CSSProperties = {
    display: 'block', fontSize: '9px', fontWeight: 600,
    letterSpacing: '0.8px', color: '#9494aa', marginBottom: '6px',
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #e2e2ee', borderRadius: '14px', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(15,14,42,0.05)' }}>
      <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '16px', fontWeight: 700, color: '#0f0e2a', marginBottom: '16px', letterSpacing: '-0.2px' }}>
        Create New User
      </h3>
      {error && (
        <div style={{ background: '#fff0f0', border: '1px solid #fca5a5', borderRadius: '8px', padding: '10px 14px', color: '#b91c1c', fontSize: '12px', marginBottom: '12px' }}>
          ⚠ {error}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div><label style={fieldLabel}>FULL NAME</label><input style={input} placeholder="John Doe" value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} /></div>
        <div><label style={fieldLabel}>EMAIL ADDRESS *</label><input style={input} type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></div>
        <div><label style={fieldLabel}>PASSWORD *</label><input style={input} type="password" placeholder="Min 6 characters" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} /></div>
        <div>
          <label style={fieldLabel}>ACCOUNT TYPE</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['user','admin'].map(role => (
              <button
                key={role}
                type="button"
                onClick={() => setForm(f => ({ ...f, role }))}
                style={{
                  flex: 1, padding: '10px 8px', borderRadius: '8px', cursor: 'pointer',
                  border: form.role === role ? '2px solid #4f46e5' : '2px solid #e2e2ee',
                  background: form.role === role ? '#eef2ff' : '#fff',
                  color: form.role === role ? '#3730a3' : '#6b6b85',
                  fontSize: '12px', fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {role === 'user' ? '👤 User' : '🛡 Admin'}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '16px' }}>
        <button onClick={onCancel} style={{ padding: '9px 14px', background: '#f0f0f8', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontFamily: "'DM Sans', sans-serif", color: '#4b4b63' }}>Cancel</button>
        <button onClick={handleSubmit} style={{ padding: '9px 18px', background: '#1e1b4b', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>Create User</button>
      </div>
    </div>
  );
};

export default UserForm;