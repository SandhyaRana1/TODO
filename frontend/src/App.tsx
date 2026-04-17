// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import LoginPage from './components/auth/LoginPage';
// import DashboardLayout from './components/layout/DashboardLayout';
// import TasksPage from './components/tasks/TasksPage'; 
// import UsersPage from './components/users/UsersPage';
// import GroupsPage from './components/groups/GroupsPage';
// // import InvitePage from './pages/InvitePage';
// import GroupTasksPage from './components/groups/GroupTasksPage';
// import InvitePage from './page/Invitepage';

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/invite/:token" element={<InvitePage />} />

//         {/* Protected */}
//         <Route path="/dashboard" element={<DashboardLayout />}>
//           <Route index element={<Navigate to="tasks" replace />} />
//           <Route path="tasks" element={<TasksPage />} />
//           <Route path="groups" element={<GroupsPage />} />
//           <Route path="groups/:groupId/tasks" element={<GroupTasksPage />} />
//           <Route path="users" element={<UsersPage />} />
//         </Route>

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/login" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


// export default App;
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/auth/LoginPage';
// import SignupPage from './components/auth/SignupPage';
import DashboardLayout from './components/layout/DashboardLayout';
import TasksPage from './components/tasks/TasksPage';
import UsersPage from './components/users/UsersPage';
import GroupsPage from './components/groups/GroupsPage';
import GroupTasksPage from './components/groups/GroupTasksPage';
import InvitePage from './page/Invitepage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        {/* <Route path="/signup" element={<SignupPage />} /> */}
        <Route path="/invite/:token" element={<InvitePage />} />

        {/* Protected */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="tasks" replace />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="groups" element={<GroupsPage />} />
          <Route path="groups/:groupId/tasks" element={<GroupTasksPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;