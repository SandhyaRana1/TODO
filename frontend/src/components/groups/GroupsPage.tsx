import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../../store';
import {
  fetchGroupsRequest,
  fetchGroupByIdRequest,
  createGroupRequest,
  deleteGroupRequest,
  addMemberRequest,
  removeMemberRequest,
  generateInviteRequest,
  clearInviteUrl,
} from '../../store/slices/groupSlice';

const ACCENT_COLORS = ['#4f46e5','#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6'];

const GroupsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { groups, loading, submitting, error, inviteUrl, inviteLoading } = useSelector(
    (state: RootState) => state.groups
  );

  const [showForm, setShowForm] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [addingTo, setAddingTo] = useState<number | null>(null);
  const [memberUserId, setMemberUserId] = useState('');
  const [inviteGroupId, setInviteGroupId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => { dispatch(fetchGroupsRequest()); }, [dispatch]);

  const handleToggleExpand = (groupId: number) => {
    if (expandedId === groupId) { setExpandedId(null); }
    else { setExpandedId(groupId); dispatch(fetchGroupByIdRequest(groupId)); }
  };

  const handleCreate = () => {
    if (!newGroupName.trim()) return;
    dispatch(createGroupRequest({ name: newGroupName.trim() }));
    setNewGroupName(''); setShowForm(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this group? All group tasks will be unassigned.'))
      dispatch(deleteGroupRequest(id));
  };

  const handleAddMember = (groupId: number) => {
    const uid = parseInt(memberUserId.trim());
    if (!uid) return alert('Enter a valid User ID');
    dispatch(addMemberRequest({ groupId, userId: uid }));
    setMemberUserId(''); setAddingTo(null);
  };

  const handleRemoveMember = (groupId: number, userId: number) => {
    dispatch(removeMemberRequest({ groupId, userId }));
  };

  const handleGenerateInvite = (groupId: number) => {
    setInviteGroupId(groupId); setCopied(false);
    dispatch(clearInviteUrl());
    dispatch(generateInviteRequest(groupId));
  };

  const handleCopyInvite = () => {
    if (inviteUrl) {
      navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inviteGroupName = groups.find(g => g.id === inviteGroupId)?.name;

  return (
    <div style={s.root}>
      {/* Header */}
      <div style={s.pageHeader}>
        <div>
          <div style={s.eyebrow}>WORKSPACE</div>
          <h1 style={s.pageTitle}>Project Groups</h1>
          <p style={s.pageSubtitle}>{groups.length} active team{groups.length !== 1 ? 's' : ''} in your workspace</p>
        </div>
        <button style={s.newBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ New Group'}
        </button>
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}

      {/* Create Form */}
      {showForm && (
        <div style={s.createCard}>
          <h3 style={s.createTitle}>Create New Group</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              style={s.input}
              value={newGroupName}
              onChange={e => setNewGroupName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleCreate()}
              placeholder="e.g. Development Team"
            />
            <button style={s.submitBtn} onClick={handleCreate} disabled={submitting}>
              {submitting ? 'Creating…' : 'Create'}
            </button>
          </div>
        </div>
      )}

      {loading && <div style={s.loading}>Loading groups…</div>}

      {!loading && groups.length === 0 && (
        <div style={s.empty}>
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>🗂️</div>
          <div style={{ fontWeight: 600, color: '#4b4b63', marginBottom: '4px' }}>No groups yet</div>
          <div style={{ fontSize: '13px', color: '#9494aa' }}>Create your first team group to get started.</div>
        </div>
      )}

      {/* Groups grid */}
      <div style={s.grid}>
        {groups.map((group, idx) => {
          const accent = ACCENT_COLORS[idx % ACCENT_COLORS.length];
          return (
            <div key={group.id} style={s.groupCard}>
              {/* Card header */}
              <div style={s.cardHeader}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: 1, minWidth: 0 }}>
                  <div style={{ ...s.groupIcon, background: accent + '20', color: accent }}>🗂️</div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={s.groupName}
                      onClick={() => navigate(`/dashboard/groups/${group.id}/tasks`)}
                    >
                      {group.name}
                    </div>
                    <div style={s.groupMeta}>
                      Created by {group.created_by_name} · {group.member_count ?? 0} member{group.member_count !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div style={s.actionRow}>
                  <button
                    style={{ ...s.chipBtn, background: '#eef2ff', color: '#3730a3', border: '1px solid #c7d2fe' }}
                    onClick={() => navigate(`/dashboard/groups/${group.id}/tasks`)}
                  >
                    📋 Tasks
                  </button>
                  <button
                    style={{ ...s.chipBtn, background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe' }}
                    onClick={() => handleGenerateInvite(group.id)}
                  >
                    🔗 Invite
                  </button>
                  <button
                    style={{ ...s.chipBtn, background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' }}
                    onClick={() => setAddingTo(addingTo === group.id ? null : group.id)}
                  >
                    + Member
                  </button>
                  <button
                    style={{ ...s.chipBtn, background: '#f8f8fc', color: '#6b6b85', border: '1px solid #e2e2ee' }}
                    onClick={() => handleToggleExpand(group.id)}
                  >
                    {expandedId === group.id ? '▲' : '▼'} Team
                  </button>
                  <button
                    style={{ ...s.chipBtn, background: '#fff0f0', color: '#dc2626', border: '1px solid #fca5a5' }}
                    onClick={() => handleDelete(group.id)}
                  >
                    🗑
                  </button>
                </div>
              </div>

              {/* Add member */}
              {addingTo === group.id && (
                <div style={s.addMemberBar}>
                  <span style={s.addMemberLabel}>User ID:</span>
                  <input
                    style={s.addMemberInput}
                    value={memberUserId}
                    onChange={e => setMemberUserId(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddMember(group.id)}
                    placeholder="Enter user ID number"
                  />
                  <button style={s.submitBtn} onClick={() => handleAddMember(group.id)} disabled={submitting}>Add</button>
                  <button style={s.cancelBtn} onClick={() => { setAddingTo(null); setMemberUserId(''); }}>✕</button>
                </div>
              )}

              {/* Members */}
              {expandedId === group.id && (
                <div style={s.membersList}>
                  {!group.members || group.members.length === 0 ? (
                    <p style={{ color: '#9494aa', fontSize: '13px', margin: 0, textAlign: 'center', padding: '12px 0' }}>
                      No members yet. Use "+ Member" or share an invite link.
                    </p>
                  ) : (
                    group.members.map(m => (
                      <div key={m.id} style={s.memberRow}>
                        <div style={s.memberAvatar}>
                          {m.name?.[0]?.toUpperCase() || '?'}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={s.memberName}>{m.name}</div>
                          <div style={s.memberEmail}>{m.email}</div>
                        </div>
                        <span style={{
                          ...s.roleBadge,
                          background: m.role === 'admin' ? '#dbeafe' : '#dcfce7',
                          color: m.role === 'admin' ? '#1d4ed8' : '#15803d',
                        }}>{m.role}</span>
                        <button
                          style={s.removeBtn}
                          onClick={() => handleRemoveMember(group.id, m.id)}
                        >Remove</button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Invite Modal */}
      {inviteGroupId && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>🔗 Invite Link</h3>
              <button style={s.closeBtn} onClick={() => { setInviteGroupId(null); dispatch(clearInviteUrl()); }}>✕</button>
            </div>
            <p style={{ color: '#6b6b85', fontSize: '13px', marginBottom: '16px', lineHeight: 1.6 }}>
              Share this link for <strong style={{ color: '#0f0e2a' }}>{inviteGroupName}</strong>. Anyone with this link can sign up and will be added to the group automatically. Link expires in 7 days.
            </p>
            {inviteLoading && <p style={{ color: '#9494aa', textAlign: 'center', padding: '12px 0' }}>Generating link…</p>}
            {inviteUrl && (
              <div style={s.inviteBox}>{inviteUrl}</div>
            )}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              {inviteUrl && (
                <button
                  onClick={handleCopyInvite}
                  style={{ ...s.submitBtn, background: copied ? '#10b981' : '#4f46e5' }}
                >
                  {copied ? '✅ Copied!' : '📋 Copy Link'}
                </button>
              )}
              <button style={s.cancelBtn} onClick={() => { setInviteGroupId(null); dispatch(clearInviteUrl()); }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const s: Record<string, React.CSSProperties> = {
  root: { fontFamily: "'DM Sans', sans-serif" },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' },
  eyebrow: { fontSize: '10px', fontWeight: 600, letterSpacing: '1px', color: '#9494aa', marginBottom: '4px' },
  pageTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '32px', fontWeight: 700, color: '#0f0e2a', letterSpacing: '-0.6px', lineHeight: 1.1, marginBottom: '6px' },
  pageSubtitle: { fontSize: '13px', color: '#6b6b85' },
  newBtn: { padding: '10px 18px', background: '#1e1b4b', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", flexShrink: 0 },
  errorBox: { background: '#fff0f0', border: '1px solid #fca5a5', color: '#b91c1c', padding: '12px 16px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' },
  createCard: { background: '#fff', border: '1px solid #e2e2ee', borderRadius: '14px', padding: '20px 24px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(15,14,42,0.05)' },
  createTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '15px', fontWeight: 700, color: '#0f0e2a', marginBottom: '12px' },
  input: { flex: 1, padding: '10px 14px', background: '#f4f4fa', border: '1.5px solid transparent', borderRadius: '8px', fontSize: '13px', color: '#0f0e2a', outline: 'none', fontFamily: "'DM Sans', sans-serif", width: '100%', boxSizing: 'border-box' },
  submitBtn: { padding: '10px 18px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap', flexShrink: 0 },
  cancelBtn: { padding: '10px 14px', background: '#f0f0f8', color: '#4b4b63', border: 'none', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", flexShrink: 0 },
  loading: { textAlign: 'center', padding: '40px', color: '#9494aa', fontSize: '14px' },
  empty: { textAlign: 'center', padding: '60px', background: '#fff', borderRadius: '14px', border: '1px solid #e2e2ee' },
  grid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  groupCard: { background: '#fff', borderRadius: '14px', border: '1px solid #e2e2ee', overflow: 'hidden', boxShadow: '0 1px 4px rgba(15,14,42,0.04)' },
  cardHeader: { padding: '18px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' },
  groupIcon: { width: 40, height: 40, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 },
  groupName: { fontSize: '15px', fontWeight: 700, color: '#0f0e2a', cursor: 'pointer', textDecoration: 'underline dotted', textDecorationColor: '#c4c4d4', letterSpacing: '-0.2px', lineHeight: 1.3 },
  groupMeta: { fontSize: '11px', color: '#9494aa', marginTop: '3px' },
  actionRow: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' },
  chipBtn: { padding: '5px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: "'DM Sans', sans-serif" },
  addMemberBar: { background: '#fffbeb', borderTop: '1px solid #fef3c7', padding: '12px 20px', display: 'flex', gap: '8px', alignItems: 'center' },
  addMemberLabel: { fontSize: '12px', color: '#6b6b85', whiteSpace: 'nowrap' },
  addMemberInput: { flex: 1, padding: '8px 12px', background: '#fff', border: '1px solid #e2e2ee', borderRadius: '6px', fontSize: '13px', outline: 'none', fontFamily: "'DM Sans', sans-serif" },
  membersList: { borderTop: '1px solid #f0f0f8', padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '8px', background: '#f8f8fc' },
  memberRow: { display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: '#fff', borderRadius: '8px', border: '1px solid #e2e2ee' },
  memberAvatar: { width: 30, height: 30, borderRadius: '50%', background: '#1e1b4b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, flexShrink: 0 },
  memberName: { fontSize: '13px', fontWeight: 600, color: '#0f0e2a' },
  memberEmail: { fontSize: '11px', color: '#9494aa' },
  roleBadge: { fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '99px' },
  removeBtn: { background: 'none', border: '1px solid #fca5a5', color: '#dc2626', padding: '3px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontFamily: "'DM Sans', sans-serif", flexShrink: 0 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(15,14,42,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' },
  modal: { background: '#fff', borderRadius: '18px', padding: '28px', maxWidth: '500px', width: '90%', boxShadow: '0 24px 64px rgba(15,14,42,0.2)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  modalTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '18px', fontWeight: 700, color: '#0f0e2a' },
  closeBtn: { background: '#f0f0f8', border: 'none', borderRadius: '6px', width: 28, height: 28, cursor: 'pointer', fontSize: '12px', color: '#6b6b85', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  inviteBox: { background: '#f4f4fa', border: '1px solid #e2e2ee', borderRadius: '8px', padding: '12px 14px', marginBottom: '16px', wordBreak: 'break-all', fontSize: '12px', color: '#3730a3', fontFamily: 'monospace' },
};

export default GroupsPage;