import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getInviteInfoApi,signupViaInviteApi } from '../api/groupApi';
// import { getInviteInfoApi, signupViaInviteApi } from '../../api/groupApi';

const InvitePage = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const [groupName, setGroupName] = useState('');
  const [tokenError, setTokenError] = useState('');
  const [tokenLoading, setTokenLoading] = useState(true);

  const [form, setForm] = useState({ full_name: '', email: '', password: '' });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) return;
    getInviteInfoApi(token)
      .then(res => {
        setGroupName(res.data.groupName);
        setTokenLoading(false);
      })
      .catch(err => {
        setTokenError(err.response?.data?.message || 'Invalid or expired invite link');
        setTokenLoading(false);
      });
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setFormError('Email and password are required');
      return;
    }
    if (form.password.length < 6) {
      setFormError('Password must be at least 6 characters');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      await signupViaInviteApi(token!, form);
      setSuccess(true);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Signup failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (tokenLoading) {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <p style={{ textAlign: 'center', color: '#888' }}>Validating invite link...</p>
        </div>
      </div>
    );
  }

  if (tokenError) {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⛔</div>
            <h2 style={{ margin: '0 0 0.5rem' }}>Invalid Invite</h2>
            <p style={{ color: '#888', marginBottom: '1.5rem' }}>{tokenError}</p>
            <button onClick={() => navigate('/login')} style={primaryBtn}>
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🎉</div>
            <h2 style={{ margin: '0 0 0.5rem' }}>You're in!</h2>
            <p style={{ color: '#666', marginBottom: '1.5rem' }}>
              Your account has been created and you've been added to <strong>{groupName}</strong>.
            </p>
            <button onClick={() => navigate('/login')} style={primaryBtn}>
              Sign In Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝</div>
          <h2 style={{ margin: '0 0 0.25rem' }}>You've been invited!</h2>
          <p style={{ color: '#666', margin: 0 }}>
            Create an account to join <strong>{groupName}</strong>
          </p>
        </div>

        {formError && (
          <div style={{ background: '#fff0f0', color: '#c00', padding: '10px 12px', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>
            ⚠️ {formError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Full Name</label>
            <input
              style={inputStyle}
              placeholder="John Doe"
              value={form.full_name}
              onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Email *</label>
            <input
              style={inputStyle}
              type="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
            />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Password *</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Min 6 characters"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
          </div>
          <button type="submit" disabled={submitting} style={primaryBtn}>
            {submitting ? 'Creating account...' : 'Create Account & Join Group'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: '#888' }}>
          Already have an account?{' '}
          <span onClick={() => navigate('/login')} style={{ color: '#4f46e5', cursor: 'pointer', fontWeight: 600 }}>
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

const pageStyle: React.CSSProperties = {
  minHeight: '100vh', display: 'flex', alignItems: 'center',
  justifyContent: 'center', background: '#f0f2f5',
};
const cardStyle: React.CSSProperties = {
  background: 'white', padding: '2.5rem', borderRadius: '12px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '100%', maxWidth: '420px',
};
const labelStyle: React.CSSProperties = {
  display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.875rem', color: '#374151',
};
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd',
  fontSize: '14px', boxSizing: 'border-box',
};
const primaryBtn: React.CSSProperties = {
  width: '100%', padding: '12px', background: '#4f46e5', color: 'white',
  border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: 'pointer',
};

export default InvitePage;