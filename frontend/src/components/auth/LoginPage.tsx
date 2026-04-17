// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { loginRequest } from '../../store/slices/authSlice';
// import { RootState } from '../../store';
// import { useNavigate } from 'react-router-dom';

// const LoginPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { loading, error, token } = useSelector((state: RootState) => state.auth);
//   const [email, setEmail] = React.useState('');
//   const [password, setPassword] = React.useState('');

//   useEffect(() => {
//     if (token) navigate('/dashboard');
//   }, [token, navigate]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     dispatch(loginRequest({ email, password }));
//   };

//   return (
//     <div style={s.root}>
//       {/* Left panel */}
//       <div style={s.left}>
//         <div style={s.leftInner}>
//           <div style={s.brand}>
//             <div style={s.brandIcon}>⊞</div>
//             <span style={s.brandName}>Focused Todo</span>
//           </div>
//           <div style={s.heroText}>
//             <h1 style={s.hero}>Curate your<br />focus,<br />master your<br />day.</h1>
//             <p style={s.heroSub}>A calm, editorial space designed for thoughtful productivity and team synchronicity.</p>
//           </div>
//           <div style={s.social}>
//             <div style={s.avatarGroup}>
//               {['E','J','K'].map((l,i) => (
//                 <div key={i} style={{ ...s.socialAvatar, marginLeft: i ? '-8px' : 0, background: ['#6d62f0','#3b82f6','#10b981'][i] }}>
//                   {l}
//                 </div>
//               ))}
//             </div>
//             <span style={s.socialText}>Join 12,000+ mindful curators today.</span>
//           </div>
//         </div>
//       </div>

//       {/* Right panel */}
//       <div style={s.right}>
//         <div style={s.card}>
//           <div style={s.cardHeader}>
//             <h2 style={s.cardTitle}>Welcome back</h2>
//             <p style={s.cardSub}>Sign in to your workspace</p>
//           </div>

//           {error && (
//             <div style={s.errorBox}>
//               <span style={s.errorIcon}>⚠</span> {error}
//             </div>
//           )}

//           <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//             <div>
//               <label style={s.label}>EMAIL ADDRESS</label>
//               <input
//                 style={s.input}
//                 type="email"
//                 placeholder="you@workspace.com"
//                 value={email}
//                 onChange={e => setEmail(e.target.value)}
//                 required
//               />
//             </div>
//             <div>
//               <label style={s.label}>PASSWORD</label>
//               <input
//                 style={s.input}
//                 type="password"
//                 placeholder="••••••••••"
//                 value={password}
//                 onChange={e => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <button style={s.submitBtn} type="submit" disabled={loading}>
//               {loading ? (
//                 <span style={{ opacity: 0.8 }}>Signing in…</span>
//               ) : (
//                 <>Sign In <span style={{ marginLeft: 8 }}>→</span></>
//               )}
//             </button>
//           </form>

//           <div style={s.trust}>
//             {['🔒 Encrypted', '✓ SOC 2', '⚿ 2FA Ready'].map(t => (
//               <span key={t} style={s.trustBadge}>{t}</span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const s: Record<string, React.CSSProperties> = {
//   root: {
//     minHeight: '100vh',
//     display: 'flex',
//     fontFamily: "'DM Sans', sans-serif",
//     background: '#f4f4fa',
//   },
//   left: {
//     width: '42%',
//     background: 'linear-gradient(160deg, #1a1840 0%, #2d2a6e 60%, #3730a3 100%)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '60px 48px',
//     position: 'relative',
//     overflow: 'hidden',
//   },
//   leftInner: {
//     position: 'relative',
//     zIndex: 1,
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '48px',
//     maxWidth: '340px',
//   },
//   brand: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '10px',
//   },
//   brandIcon: {
//     width: 36,
//     height: 36,
//     background: 'rgba(255,255,255,0.15)',
//     borderRadius: 8,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '18px',
//     color: '#fff',
//     backdropFilter: 'blur(8px)',
//   },
//   brandName: {
//     color: '#fff',
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontWeight: 600,
//     fontSize: '17px',
//     letterSpacing: '-0.3px',
//   },
//   heroText: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '16px',
//   },
//   hero: {
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontSize: '42px',
//     fontWeight: 700,
//     lineHeight: 1.1,
//     color: '#ffffff',
//     letterSpacing: '-1px',
//   },
//   heroSub: {
//     color: 'rgba(165,180,252,0.85)',
//     fontSize: '15px',
//     lineHeight: 1.7,
//     fontWeight: 300,
//   },
//   social: {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '12px',
//   },
//   avatarGroup: { display: 'flex', alignItems: 'center' },
//   socialAvatar: {
//     width: 32,
//     height: 32,
//     borderRadius: '50%',
//     border: '2px solid rgba(255,255,255,0.3)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     color: '#fff',
//     fontSize: '12px',
//     fontWeight: 700,
//   },
//   socialText: {
//     color: 'rgba(165,180,252,0.7)',
//     fontSize: '13px',
//   },
//   right: {
//     flex: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '40px 32px',
//     background: '#f4f4fa',
//   },
//   card: {
//     background: '#ffffff',
//     borderRadius: '20px',
//     padding: '48px 44px',
//     width: '100%',
//     maxWidth: '440px',
//     boxShadow: '0 12px 40px rgba(15,14,42,0.10)',
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '28px',
//   },
//   cardHeader: { display: 'flex', flexDirection: 'column', gap: '6px' },
//   cardTitle: {
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontSize: '28px',
//     fontWeight: 700,
//     color: '#0f0e2a',
//     letterSpacing: '-0.5px',
//   },
//   cardSub: { color: '#9494aa', fontSize: '14px' },
//   errorBox: {
//     background: '#fff0f0',
//     border: '1px solid #fca5a5',
//     color: '#b91c1c',
//     padding: '12px 16px',
//     borderRadius: '10px',
//     fontSize: '13px',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//   },
//   errorIcon: { fontSize: '15px' },
//   label: {
//     display: 'block',
//     fontSize: '10px',
//     fontWeight: 600,
//     letterSpacing: '0.8px',
//     color: '#6b6b85',
//     marginBottom: '8px',
//   },
//   input: {
//     width: '100%',
//     padding: '13px 16px',
//     background: '#f0f0f8',
//     border: '1.5px solid transparent',
//     borderRadius: '10px',
//     fontSize: '14px',
//     color: '#0f0e2a',
//     outline: 'none',
//     boxSizing: 'border-box' as const,
//   },
//   submitBtn: {
//     width: '100%',
//     padding: '15px',
//     background: 'linear-gradient(135deg, #4f46e5, #3730a3)',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '12px',
//     fontSize: '15px',
//     fontWeight: 600,
//     cursor: 'pointer',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     boxShadow: '0 4px 16px rgba(79,70,229,0.35)',
//     letterSpacing: '-0.2px',
//   },
//   trust: {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '16px',
//     paddingTop: '4px',
//   },
//   trustBadge: {
//     fontSize: '11px',
//     color: '#9494aa',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '4px',
//   },
// };

// export default LoginPage;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest } from '../../store/slices/authSlice';
import { RootState } from '../../store';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector((state: RootState) => state.auth);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  useEffect(() => {
    if (token) navigate('/dashboard');
  }, [token, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginRequest({ email, password }));
  };

  return (
    <div style={s.root}>
      {/* Left panel */}
      <div style={s.left}>
        <div style={s.leftInner}>
          <div style={s.brand}>
            <div style={s.brandIcon}>⊞</div>
            <span style={s.brandName}>Focused Todo</span>
          </div>
          <div style={s.heroText}>
            <h1 style={s.hero}>Curate your<br />focus,<br />master your<br />day.</h1>
            <p style={s.heroSub}>A calm, editorial space designed for thoughtful productivity and team synchronicity.</p>
          </div>
          <div style={s.social}>
            <div style={s.avatarGroup}>
              {['E','J','K'].map((l,i) => (
                <div key={i} style={{ ...s.socialAvatar, marginLeft: i ? '-8px' : 0, background: ['#6d62f0','#3b82f6','#10b981'][i] }}>
                  {l}
                </div>
              ))}
            </div>
            <span style={s.socialText}>Join 12,000+ mindful curators today.</span>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={s.right}>
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h2 style={s.cardTitle}>Welcome back</h2>
            <p style={s.cardSub}>Sign in to your workspace</p>
          </div>

          {error && (
            <div style={s.errorBox}>
              <span style={s.errorIcon}>⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={s.label}>EMAIL ADDRESS</label>
              <input
                style={s.input}
                type="email"
                placeholder="you@workspace.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label style={s.label}>PASSWORD</label>
              <input
                style={s.input}
                type="password"
                placeholder="••••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <button style={s.submitBtn} type="submit" disabled={loading}>
              {loading ? (
                <span style={{ opacity: 0.8 }}>Signing in…</span>
              ) : (
                <>Sign In <span style={{ marginLeft: 8 }}>→</span></>
              )}
            </button>
          </form>

          {/* Sign up link */}
          <p style={{ textAlign: 'center', fontSize: '13px', color: '#9494aa', marginTop: '-4px' }}>
            Don't have an account?{' '}
            <span
              onClick={() => navigate('/signup')}
              style={{ color: '#4f46e5', cursor: 'pointer', fontWeight: 600 }}
            >
              Create one
            </span>
          </p>

          <div style={s.trust}>
            {['🔒 Encrypted', '✓ SOC 2', '⚿ 2FA Ready'].map(t => (
              <span key={t} style={s.trustBadge}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const s: Record<string, React.CSSProperties> = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    fontFamily: "'DM Sans', sans-serif",
    background: '#f4f4fa',
  },
  left: {
    width: '42%',
    background: 'linear-gradient(160deg, #1a1840 0%, #2d2a6e 60%, #3730a3 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 48px',
    position: 'relative',
    overflow: 'hidden',
  },
  leftInner: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '48px',
    maxWidth: '340px',
  },
  brand: { display: 'flex', alignItems: 'center', gap: '10px' },
  brandIcon: {
    width: 36, height: 36,
    background: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '18px', color: '#fff', backdropFilter: 'blur(8px)',
  },
  brandName: {
    color: '#fff',
    fontFamily: "'Bricolage Grotesque', sans-serif",
    fontWeight: 600, fontSize: '17px', letterSpacing: '-0.3px',
  },
  heroText: { display: 'flex', flexDirection: 'column', gap: '16px' },
  hero: {
    fontFamily: "'Bricolage Grotesque', sans-serif",
    fontSize: '42px', fontWeight: 700, lineHeight: 1.1,
    color: '#ffffff', letterSpacing: '-1px',
  },
  heroSub: { color: 'rgba(165,180,252,0.85)', fontSize: '15px', lineHeight: 1.7, fontWeight: 300 },
  social: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatarGroup: { display: 'flex', alignItems: 'center' },
  socialAvatar: {
    width: 32, height: 32, borderRadius: '50%',
    border: '2px solid rgba(255,255,255,0.3)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontSize: '12px', fontWeight: 700,
  },
  socialText: { color: 'rgba(165,180,252,0.7)', fontSize: '13px' },
  right: {
    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '40px 32px', background: '#f4f4fa',
  },
  card: {
    background: '#ffffff', borderRadius: '20px', padding: '48px 44px',
    width: '100%', maxWidth: '440px',
    boxShadow: '0 12px 40px rgba(15,14,42,0.10)',
    display: 'flex', flexDirection: 'column', gap: '28px',
  },
  cardHeader: { display: 'flex', flexDirection: 'column', gap: '6px' },
  cardTitle: {
    fontFamily: "'Bricolage Grotesque', sans-serif",
    fontSize: '28px', fontWeight: 700, color: '#0f0e2a', letterSpacing: '-0.5px',
  },
  cardSub: { color: '#9494aa', fontSize: '14px' },
  errorBox: {
    background: '#fff0f0', border: '1px solid #fca5a5', color: '#b91c1c',
    padding: '12px 16px', borderRadius: '10px', fontSize: '13px',
    display: 'flex', alignItems: 'center', gap: '8px',
  },
  errorIcon: { fontSize: '15px' },
  label: {
    display: 'block', fontSize: '10px', fontWeight: 600,
    letterSpacing: '0.8px', color: '#6b6b85', marginBottom: '8px',
  },
  input: {
    width: '100%', padding: '13px 16px',
    background: '#f0f0f8', border: '1.5px solid transparent',
    borderRadius: '10px', fontSize: '14px', color: '#0f0e2a',
    outline: 'none', boxSizing: 'border-box' as const,
  },
  submitBtn: {
    width: '100%', padding: '15px',
    background: 'linear-gradient(135deg, #4f46e5, #3730a3)',
    color: '#fff', border: 'none', borderRadius: '12px',
    fontSize: '15px', fontWeight: 600, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 16px rgba(79,70,229,0.35)', letterSpacing: '-0.2px',
  },
  trust: { display: 'flex', justifyContent: 'center', gap: '16px', paddingTop: '4px' },
  trustBadge: { fontSize: '11px', color: '#9494aa', display: 'flex', alignItems: 'center', gap: '4px' },
};

export default LoginPage;