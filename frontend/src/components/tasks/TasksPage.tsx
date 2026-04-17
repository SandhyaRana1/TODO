// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { RootState } from '../../store';
// import {
//   fetchTasksRequest,
//   createTaskRequest,
//   updateTaskRequest,
//   deleteTaskRequest,
//   Task,
// } from '../../store/slices/taskSlice';

// const COLUMNS = [
//   { key: 'pending',     label: 'Pending',     color: '#f59e0b', bg: '#fffbeb', dot: '#f59e0b' },
//   { key: 'in_progress', label: 'In Progress', color: '#3b82f6', bg: '#eff6ff', dot: '#3b82f6' },
//   { key: 'completed',   label: 'Completed',   color: '#10b981', bg: '#ecfdf5', dot: '#10b981' },
// ];

// const TasksPage = () => {
//   const dispatch = useDispatch();
//   const { tasks, loading, submitting, error } = useSelector((state: RootState) => state.tasks);
//   const { user } = useSelector((state: RootState) => state.auth);

//   const [showCreate, setShowCreate] = useState(false);
//   const [newTitle, setNewTitle] = useState('');
//   const [newDesc, setNewDesc] = useState('');
//   const [newStatus, setNewStatus] = useState('pending');

//   const [editingTask, setEditingTask] = useState<Task | null>(null);
//   const [editTitle, setEditTitle] = useState('');
//   const [editDesc, setEditDesc] = useState('');
//   const [editStatus, setEditStatus] = useState('');

//   useEffect(() => { dispatch(fetchTasksRequest()); }, [dispatch]);

//   const handleCreate = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!newTitle.trim()) return;
//     dispatch(createTaskRequest({ title: newTitle.trim(), description: newDesc.trim() || undefined }));
//     setNewTitle(''); setNewDesc(''); setShowCreate(false);
//   };

//   const handleEditOpen = (task: Task) => {
//     setEditingTask(task);
//     setEditTitle(task.title);
//     setEditDesc(task.description || '');
//     setEditStatus(task.status);
//   };

//   const handleEditSave = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!editingTask) return;
//     dispatch(updateTaskRequest({ id: editingTask.id, data: { title: editTitle, description: editDesc, status: editStatus } }));
//     setEditingTask(null);
//   };

//   const handleDelete = (id: number) => {
//     if (window.confirm('Delete this task?')) dispatch(deleteTaskRequest(id));
//   };

//   const canEdit   = (t: Task) => t.owner_id === user?.id;
//   const canDelete = (t: Task) => user?.role === 'admin' || t.owner_id === user?.id;

//   // Group tasks
//   const byStatus = (status: string) => tasks.filter(t => t.status === status);

//   // Stats
//   const total     = tasks.length;
//   const completed = tasks.filter(t => t.status === 'completed').length;

//   return (
//     <div style={s.root}>
//       {/* Page Header */}
//       <div style={s.pageHeader}>
//         <div>
//           <div style={s.eyebrow}>PERSONAL DASHBOARD</div>
//           <h1 style={s.pageTitle}>Today's Focus</h1>
//           <p style={s.pageSubtitle}>
//             You have <strong>{tasks.filter(t => t.status !== 'completed').length}</strong> active tasks across your workspace.
//           </p>
//         </div>
//         <div style={s.statsRow}>
//           <div style={s.statCard}>
//             <div style={s.statLabel}>COMPLETED</div>
//             <div style={s.statValue}>
//               {completed} <span style={s.statTotal}>/ {total}</span>
//             </div>
//           </div>
//           <div style={s.statCard}>
//             <div style={s.statLabel}>IN PROGRESS</div>
//             <div style={s.statValue}>{tasks.filter(t => t.status === 'in_progress').length}</div>
//           </div>
//         </div>
//       </div>

//       {/* Toolbar */}
//       <div style={s.toolbar}>
//         <h2 style={s.sectionTitle}>Active Tasks</h2>
//         <button style={s.newBtn} onClick={() => setShowCreate(!showCreate)}>
//           {showCreate ? '✕ Cancel' : '+ New Task'}
//         </button>
//       </div>

//       {error && <div style={s.errorBox}>⚠ {error}</div>}

//       {/* Create Form */}
//       {showCreate && (
//         <div style={s.createForm}>
//           <h3 style={s.formTitle}>Create New Task</h3>
//           <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//             <input style={s.input} placeholder="Task title *" value={newTitle} onChange={e => setNewTitle(e.target.value)} required />
//             <textarea style={{ ...s.input, height: 72, resize: 'vertical' } as React.CSSProperties} placeholder="Description (optional)" value={newDesc} onChange={e => setNewDesc(e.target.value)} />
//             <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
//               <select style={{ ...s.input, flex: '0 0 180px' }} value={newStatus} onChange={e => setNewStatus(e.target.value)}>
//                 <option value="pending">⏳ Pending</option>
//                 <option value="in_progress">🔄 In Progress</option>
//                 <option value="completed">✅ Completed</option>
//               </select>
//               <button style={s.submitBtn} type="submit" disabled={submitting}>
//                 {submitting ? 'Creating…' : 'Create Task'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Kanban Board */}
//       {loading ? (
//         <div style={s.loading}>Loading tasks…</div>
//       ) : (
//         <div style={s.kanban}>
//           {COLUMNS.map(col => {
//             const colTasks = byStatus(col.key);
//             return (
//               <div key={col.key} style={s.column}>
//                 {/* Column header */}
//                 <div style={s.colHeader}>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                     <span style={{ ...s.colDot, background: col.dot }} />
//                     <span style={s.colLabel}>{col.label}</span>
//                   </div>
//                   <span style={{ ...s.colCount, background: col.bg, color: col.color }}>
//                     {colTasks.length}
//                   </span>
//                 </div>

//                 {/* Cards */}
//                 <div style={s.cards}>
//                   {colTasks.length === 0 ? (
//                     <div style={s.emptyCol}>No tasks here</div>
//                   ) : (
//                     colTasks.map(task => (
//                       <div key={task.id} style={s.card}>
//                         {/* Card top */}
//                         <div style={s.cardTop}>
//                           <div style={{ ...s.statusPip, background: col.dot }} />
//                           <div style={s.cardActions}>
//                             {canEdit(task) && (
//                               <button style={s.iconBtn} onClick={() => handleEditOpen(task)} title="Edit">✏️</button>
//                             )}
//                             {canDelete(task) && (
//                               <button style={s.iconBtn} onClick={() => handleDelete(task.id)} title="Delete">🗑️</button>
//                             )}
//                           </div>
//                         </div>

//                         <h3 style={s.cardTitle}>{task.title}</h3>
//                         {task.description && <p style={s.cardDesc}>{task.description}</p>}

//                         <div style={s.cardFooter}>
//                           <div style={s.ownerChip}>
//                             <div style={s.ownerAvatar}>
//                               {task.owner_name?.[0]?.toUpperCase() || '?'}
//                             </div>
//                             <span style={s.ownerName}>{task.owner_name}</span>
//                           </div>
//                           {task.group_name && (
//                             <span style={s.groupTag}>{task.group_name}</span>
//                           )}
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Edit Modal */}
//       {editingTask && (
//         <div style={s.overlay}>
//           <div style={s.modal}>
//             <div style={s.modalHeader}>
//               <h3 style={s.modalTitle}>Edit Task</h3>
//               <button style={s.closeBtn} onClick={() => setEditingTask(null)}>✕</button>
//             </div>
//             <form onSubmit={handleEditSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//               <div>
//                 <label style={s.fieldLabel}>TITLE</label>
//                 <input style={s.input} value={editTitle} onChange={e => setEditTitle(e.target.value)} required />
//               </div>
//               <div>
//                 <label style={s.fieldLabel}>DESCRIPTION</label>
//                 <textarea style={{ ...s.input, height: 80, resize: 'vertical' } as React.CSSProperties} value={editDesc} onChange={e => setEditDesc(e.target.value)} />
//               </div>
//               <div>
//                 <label style={s.fieldLabel}>STATUS</label>
//                 <select style={s.input} value={editStatus} onChange={e => setEditStatus(e.target.value)}>
//                   <option value="pending">⏳ Pending</option>
//                   <option value="in_progress">🔄 In Progress</option>
//                   <option value="completed">✅ Completed</option>
//                 </select>
//               </div>
//               <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
//                 <button style={s.submitBtn} type="submit" disabled={submitting}>
//                   {submitting ? 'Saving…' : 'Save Changes'}
//                 </button>
//                 <button style={s.cancelBtn} type="button" onClick={() => setEditingTask(null)}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const s: Record<string, React.CSSProperties> = {
//   root: { fontFamily: "'DM Sans', sans-serif" },
//   pageHeader: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: '28px',
//     flexWrap: 'wrap',
//     gap: '20px',
//   },
//   eyebrow: {
//     fontSize: '10px',
//     fontWeight: 600,
//     letterSpacing: '1px',
//     color: '#9494aa',
//     marginBottom: '4px',
//   },
//   pageTitle: {
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontSize: '36px',
//     fontWeight: 700,
//     color: '#0f0e2a',
//     letterSpacing: '-0.8px',
//     lineHeight: 1.1,
//     marginBottom: '6px',
//   },
//   pageSubtitle: { fontSize: '14px', color: '#6b6b85' },
//   statsRow: { display: 'flex', gap: '12px' },
//   statCard: {
//     background: '#fff',
//     border: '1px solid #e2e2ee',
//     borderRadius: '12px',
//     padding: '16px 24px',
//     minWidth: '120px',
//   },
//   statLabel: { fontSize: '9px', fontWeight: 600, letterSpacing: '0.8px', color: '#9494aa', marginBottom: '6px' },
//   statValue: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '28px', fontWeight: 700, color: '#0f0e2a', lineHeight: 1 },
//   statTotal: { fontSize: '16px', color: '#9494aa', fontWeight: 400 },
//   toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
//   sectionTitle: {
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontSize: '18px',
//     fontWeight: 700,
//     color: '#0f0e2a',
//     letterSpacing: '-0.3px',
//   },
//   newBtn: {
//     padding: '9px 18px',
//     background: '#1e1b4b',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '13px',
//     fontWeight: 600,
//     cursor: 'pointer',
//     fontFamily: "'DM Sans', sans-serif",
//   },
//   errorBox: {
//     background: '#fff0f0',
//     border: '1px solid #fca5a5',
//     color: '#b91c1c',
//     padding: '12px 16px',
//     borderRadius: '10px',
//     fontSize: '13px',
//     marginBottom: '16px',
//   },
//   createForm: {
//     background: '#fff',
//     border: '1px solid #e2e2ee',
//     borderRadius: '14px',
//     padding: '24px',
//     marginBottom: '20px',
//     boxShadow: '0 2px 8px rgba(15,14,42,0.06)',
//   },
//   formTitle: {
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontSize: '16px',
//     fontWeight: 700,
//     color: '#0f0e2a',
//     marginBottom: '16px',
//     letterSpacing: '-0.2px',
//   },
//   input: {
//     width: '100%',
//     padding: '10px 14px',
//     background: '#f4f4fa',
//     border: '1.5px solid transparent',
//     borderRadius: '8px',
//     fontSize: '13px',
//     color: '#0f0e2a',
//     outline: 'none',
//     boxSizing: 'border-box',
//     fontFamily: "'DM Sans', sans-serif",
//   },
//   submitBtn: {
//     padding: '10px 20px',
//     background: '#4f46e5',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '13px',
//     fontWeight: 600,
//     cursor: 'pointer',
//     fontFamily: "'DM Sans', sans-serif",
//   },
//   cancelBtn: {
//     padding: '10px 16px',
//     background: '#f0f0f8',
//     color: '#4b4b63',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '13px',
//     fontWeight: 500,
//     cursor: 'pointer',
//     fontFamily: "'DM Sans', sans-serif",
//   },
//   loading: { textAlign: 'center', padding: '60px', color: '#9494aa', fontSize: '14px' },

//   // Kanban
//   kanban: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(3, 1fr)',
//     gap: '16px',
//     alignItems: 'start',
//   },
//   column: {
//     background: '#f8f8fc',
//     borderRadius: '14px',
//     border: '1px solid #e2e2ee',
//     overflow: 'hidden',
//   },
//   colHeader: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: '14px 16px',
//     borderBottom: '1px solid #e2e2ee',
//     background: '#fff',
//   },
//   colDot: { width: 8, height: 8, borderRadius: '50%', flexShrink: 0 },
//   colLabel: { fontSize: '13px', fontWeight: 600, color: '#0f0e2a' },
//   colCount: {
//     fontSize: '11px',
//     fontWeight: 700,
//     padding: '2px 8px',
//     borderRadius: '99px',
//   },
//   cards: { padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' },
//   emptyCol: {
//     textAlign: 'center',
//     padding: '32px 16px',
//     color: '#c4c4d4',
//     fontSize: '12px',
//   },
//   card: {
//     background: '#fff',
//     borderRadius: '10px',
//     padding: '14px',
//     border: '1px solid #e2e2ee',
//     boxShadow: '0 1px 3px rgba(15,14,42,0.04)',
//   },
//   cardTop: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '10px',
//   },
//   statusPip: { width: 6, height: 6, borderRadius: '50%' },
//   cardActions: { display: 'flex', gap: '4px' },
//   iconBtn: {
//     background: 'none',
//     border: 'none',
//     cursor: 'pointer',
//     fontSize: '13px',
//     padding: '3px 4px',
//     borderRadius: '4px',
//     opacity: 0.6,
//   },
//   cardTitle: {
//     fontSize: '13px',
//     fontWeight: 600,
//     color: '#0f0e2a',
//     marginBottom: '6px',
//     lineHeight: 1.4,
//     letterSpacing: '-0.1px',
//   },
//   cardDesc: {
//     fontSize: '12px',
//     color: '#6b6b85',
//     lineHeight: 1.5,
//     marginBottom: '12px',
//   },
//   cardFooter: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderTop: '1px solid #f0f0f8',
//     paddingTop: '10px',
//     marginTop: '10px',
//   },
//   ownerChip: { display: 'flex', alignItems: 'center', gap: '6px' },
//   ownerAvatar: {
//     width: 22,
//     height: 22,
//     borderRadius: '50%',
//     background: '#1e1b4b',
//     color: '#fff',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '9px',
//     fontWeight: 700,
//   },
//   ownerName: { fontSize: '11px', color: '#6b6b85', fontWeight: 500 },
//   groupTag: {
//     fontSize: '10px',
//     fontWeight: 600,
//     padding: '2px 8px',
//     borderRadius: '99px',
//     background: '#eef2ff',
//     color: '#3730a3',
//     letterSpacing: '0.2px',
//   },

//   // Modal
//   overlay: {
//     position: 'fixed',
//     inset: 0,
//     background: 'rgba(15,14,42,0.5)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     zIndex: 1000,
//     backdropFilter: 'blur(4px)',
//   },
//   modal: {
//     background: '#fff',
//     borderRadius: '18px',
//     padding: '28px',
//     width: '100%',
//     maxWidth: '480px',
//     boxShadow: '0 24px 64px rgba(15,14,42,0.2)',
//   },
//   modalHeader: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '20px',
//   },
//   modalTitle: {
//     fontFamily: "'Bricolage Grotesque', sans-serif",
//     fontSize: '18px',
//     fontWeight: 700,
//     color: '#0f0e2a',
//     letterSpacing: '-0.3px',
//   },
//   closeBtn: {
//     background: '#f0f0f8',
//     border: 'none',
//     borderRadius: '6px',
//     width: 28,
//     height: 28,
//     cursor: 'pointer',
//     fontSize: '12px',
//     color: '#6b6b85',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   fieldLabel: {
//     display: 'block',
//     fontSize: '9px',
//     fontWeight: 600,
//     letterSpacing: '0.8px',
//     color: '#9494aa',
//     marginBottom: '6px',
//   },
// };

// export default TasksPage;
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import {
  fetchTasksRequest,
  createTaskRequest,
  updateTaskRequest,
  deleteTaskRequest,
  Task,
} from '../../store/slices/taskSlice';

const COLUMNS = [
  { key: 'pending',     label: 'Pending',     color: '#f59e0b', bg: '#fffbeb', dot: '#f59e0b' },
  { key: 'in_progress', label: 'In Progress', color: '#3b82f6', bg: '#eff6ff', dot: '#3b82f6' },
  { key: 'completed',   label: 'Completed',   color: '#10b981', bg: '#ecfdf5', dot: '#10b981' },
];

const TasksPage = () => {
  const dispatch = useDispatch();
  const { tasks, loading, submitting, error } = useSelector((state: RootState) => state.tasks);
  const { user } = useSelector((state: RootState) => state.auth);

  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newStatus, setNewStatus] = useState('pending');

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStatus, setEditStatus] = useState('');

  useEffect(() => { dispatch(fetchTasksRequest()); }, [dispatch]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    // ✅ status is now passed to the backend
    dispatch(createTaskRequest({
      title: newTitle.trim(),
      description: newDesc.trim() || undefined,
      status: newStatus,
    }));
    setNewTitle(''); setNewDesc(''); setNewStatus('pending'); setShowCreate(false);
  };

  const handleEditOpen = (task: Task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDesc(task.description || '');
    setEditStatus(task.status);
  };

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    dispatch(updateTaskRequest({
      id: editingTask.id,
      data: { title: editTitle, description: editDesc, status: editStatus },
    }));
    setEditingTask(null);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this task?')) dispatch(deleteTaskRequest(id));
  };

  const canEdit   = (t: Task) => t.owner_id === user?.id;
  const canDelete = (t: Task) => user?.role === 'admin' || t.owner_id === user?.id;

  const byStatus = (status: string) => tasks.filter(t => t.status === status);

  const total     = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;

  return (
    <div style={s.root}>
      {/* Page Header */}
      <div style={s.pageHeader}>
        <div>
          <div style={s.eyebrow}>PERSONAL DASHBOARD</div>
          <h1 style={s.pageTitle}>Today's Focus</h1>
          <p style={s.pageSubtitle}>
            You have <strong>{tasks.filter(t => t.status !== 'completed').length}</strong> active tasks across your workspace.
          </p>
        </div>
        <div style={s.statsRow}>
          <div style={s.statCard}>
            <div style={s.statLabel}>COMPLETED</div>
            <div style={s.statValue}>
              {completed} <span style={s.statTotal}>/ {total}</span>
            </div>
          </div>
          <div style={s.statCard}>
            <div style={s.statLabel}>IN PROGRESS</div>
            <div style={s.statValue}>{tasks.filter(t => t.status === 'in_progress').length}</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div style={s.toolbar}>
        <h2 style={s.sectionTitle}>Active Tasks</h2>
        <button style={s.newBtn} onClick={() => setShowCreate(!showCreate)}>
          {showCreate ? '✕ Cancel' : '+ New Task'}
        </button>
      </div>

      {error && <div style={s.errorBox}>⚠ {error}</div>}

      {/* Create Form */}
      {showCreate && (
        <div style={s.createForm}>
          <h3 style={s.formTitle}>Create New Task</h3>
          <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              style={s.input}
              placeholder="Task title *"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              required
            />
            <textarea
              style={{ ...s.input, height: 72, resize: 'vertical' } as React.CSSProperties}
              placeholder="Description (optional)"
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{ flex: '0 0 auto' }}>
                <label style={s.fieldLabel}>STATUS</label>
                <select
                  style={{ ...s.input, width: '180px' }}
                  value={newStatus}
                  onChange={e => setNewStatus(e.target.value)}
                >
                  <option value="pending">⏳ Pending</option>
                  <option value="in_progress">🔄 In Progress</option>
                  <option value="completed">✅ Completed</option>
                </select>
              </div>
              <button style={{ ...s.submitBtn, alignSelf: 'flex-end' }} type="submit" disabled={submitting}>
                {submitting ? 'Creating…' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Kanban Board */}
      {loading ? (
        <div style={s.loading}>Loading tasks…</div>
      ) : (
        <div style={s.kanban}>
          {COLUMNS.map(col => {
            const colTasks = byStatus(col.key);
            return (
              <div key={col.key} style={s.column}>
                <div style={s.colHeader}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ ...s.colDot, background: col.dot }} />
                    <span style={s.colLabel}>{col.label}</span>
                  </div>
                  <span style={{ ...s.colCount, background: col.bg, color: col.color }}>
                    {colTasks.length}
                  </span>
                </div>

                <div style={s.cards}>
                  {colTasks.length === 0 ? (
                    <div style={s.emptyCol}>No tasks here</div>
                  ) : (
                    colTasks.map(task => (
                      <div key={task.id} style={s.card}>
                        <div style={s.cardTop}>
                          <div style={{ ...s.statusPip, background: col.dot }} />
                          <div style={s.cardActions}>
                            {canEdit(task) && (
                              <button style={s.iconBtn} onClick={() => handleEditOpen(task)} title="Edit">✏️</button>
                            )}
                            {canDelete(task) && (
                              <button style={s.iconBtn} onClick={() => handleDelete(task.id)} title="Delete">🗑️</button>
                            )}
                          </div>
                        </div>

                        <h3 style={s.cardTitle}>{task.title}</h3>
                        {task.description && <p style={s.cardDesc}>{task.description}</p>}

                        <div style={s.cardFooter}>
                          <div style={s.ownerChip}>
                            <div style={s.ownerAvatar}>
                              {task.owner_name?.[0]?.toUpperCase() || '?'}
                            </div>
                            <span style={s.ownerName}>{task.owner_name}</span>
                          </div>
                          {task.group_name && (
                            <span style={s.groupTag}>{task.group_name}</span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Modal */}
      {editingTask && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>Edit Task</h3>
              <button style={s.closeBtn} onClick={() => setEditingTask(null)}>✕</button>
            </div>
            <form onSubmit={handleEditSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={s.fieldLabel}>TITLE</label>
                <input style={s.input} value={editTitle} onChange={e => setEditTitle(e.target.value)} required />
              </div>
              <div>
                <label style={s.fieldLabel}>DESCRIPTION</label>
                <textarea
                  style={{ ...s.input, height: 80, resize: 'vertical' } as React.CSSProperties}
                  value={editDesc}
                  onChange={e => setEditDesc(e.target.value)}
                />
              </div>
              <div>
                <label style={s.fieldLabel}>STATUS</label>
                <select style={s.input} value={editStatus} onChange={e => setEditStatus(e.target.value)}>
                  <option value="pending">⏳ Pending</option>
                  <option value="in_progress">🔄 In Progress</option>
                  <option value="completed">✅ Completed</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
                <button style={s.submitBtn} type="submit" disabled={submitting}>
                  {submitting ? 'Saving…' : 'Save Changes'}
                </button>
                <button style={s.cancelBtn} type="button" onClick={() => setEditingTask(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const s: Record<string, React.CSSProperties> = {
  root: { fontFamily: "'DM Sans', sans-serif" },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '20px' },
  eyebrow: { fontSize: '10px', fontWeight: 600, letterSpacing: '1px', color: '#9494aa', marginBottom: '4px' },
  pageTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '36px', fontWeight: 700, color: '#0f0e2a', letterSpacing: '-0.8px', lineHeight: 1.1, marginBottom: '6px' },
  pageSubtitle: { fontSize: '14px', color: '#6b6b85' },
  statsRow: { display: 'flex', gap: '12px' },
  statCard: { background: '#fff', border: '1px solid #e2e2ee', borderRadius: '12px', padding: '16px 24px', minWidth: '120px' },
  statLabel: { fontSize: '9px', fontWeight: 600, letterSpacing: '0.8px', color: '#9494aa', marginBottom: '6px' },
  statValue: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '28px', fontWeight: 700, color: '#0f0e2a', lineHeight: 1 },
  statTotal: { fontSize: '16px', color: '#9494aa', fontWeight: 400 },
  toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  sectionTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '18px', fontWeight: 700, color: '#0f0e2a', letterSpacing: '-0.3px' },
  newBtn: { padding: '9px 18px', background: '#1e1b4b', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  errorBox: { background: '#fff0f0', border: '1px solid #fca5a5', color: '#b91c1c', padding: '12px 16px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' },
  createForm: { background: '#fff', border: '1px solid #e2e2ee', borderRadius: '14px', padding: '24px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(15,14,42,0.06)' },
  formTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '16px', fontWeight: 700, color: '#0f0e2a', marginBottom: '16px', letterSpacing: '-0.2px' },
  fieldLabel: { display: 'block', fontSize: '9px', fontWeight: 600, letterSpacing: '0.8px', color: '#9494aa', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', background: '#f4f4fa', border: '1.5px solid transparent', borderRadius: '8px', fontSize: '13px', color: '#0f0e2a', outline: 'none', boxSizing: 'border-box', fontFamily: "'DM Sans', sans-serif" },
  submitBtn: { padding: '10px 20px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  cancelBtn: { padding: '10px 16px', background: '#f0f0f8', color: '#4b4b63', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  loading: { textAlign: 'center', padding: '60px', color: '#9494aa', fontSize: '14px' },
  kanban: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignItems: 'start' },
  column: { background: '#f8f8fc', borderRadius: '14px', border: '1px solid #e2e2ee', overflow: 'hidden' },
  colHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #e2e2ee', background: '#fff' },
  colDot: { width: 8, height: 8, borderRadius: '50%', flexShrink: 0 },
  colLabel: { fontSize: '13px', fontWeight: 600, color: '#0f0e2a' },
  colCount: { fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '99px' },
  cards: { padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' },
  emptyCol: { textAlign: 'center', padding: '32px 16px', color: '#c4c4d4', fontSize: '12px' },
  card: { background: '#fff', borderRadius: '10px', padding: '14px', border: '1px solid #e2e2ee', boxShadow: '0 1px 3px rgba(15,14,42,0.04)' },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  statusPip: { width: 6, height: 6, borderRadius: '50%' },
  cardActions: { display: 'flex', gap: '4px' },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '13px', padding: '3px 4px', borderRadius: '4px', opacity: 0.6 },
  cardTitle: { fontSize: '13px', fontWeight: 600, color: '#0f0e2a', marginBottom: '6px', lineHeight: 1.4, letterSpacing: '-0.1px' },
  cardDesc: { fontSize: '12px', color: '#6b6b85', lineHeight: 1.5, marginBottom: '12px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f0f0f8', paddingTop: '10px', marginTop: '10px' },
  ownerChip: { display: 'flex', alignItems: 'center', gap: '6px' },
  ownerAvatar: { width: 22, height: 22, borderRadius: '50%', background: '#1e1b4b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 },
  ownerName: { fontSize: '11px', color: '#6b6b85', fontWeight: 500 },
  groupTag: { fontSize: '10px', fontWeight: 600, padding: '2px 8px', borderRadius: '99px', background: '#eef2ff', color: '#3730a3', letterSpacing: '0.2px' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(15,14,42,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' },
  modal: { background: '#fff', borderRadius: '18px', padding: '28px', width: '100%', maxWidth: '480px', boxShadow: '0 24px 64px rgba(15,14,42,0.2)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modalTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '18px', fontWeight: 700, color: '#0f0e2a', letterSpacing: '-0.3px' },
  closeBtn: { background: '#f0f0f8', border: 'none', borderRadius: '6px', width: 28, height: 28, cursor: 'pointer', fontSize: '12px', color: '#6b6b85', display: 'flex', alignItems: 'center', justifyContent: 'center' },
};

export default TasksPage;