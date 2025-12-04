import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateTeam from './pages/CreateTeam';
import MyTeams from './pages/MyTeams';
// import PickSquad from './pages/PickSquad';
// import Leagues from './pages/Leagues';
// import Statistics from './pages/Statistics';
// import Rules from './pages/Rules';
// import Profile from './pages/Profile';
// import NotFound from './pages/NotFound';

function App() {
return (
  <Router>
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
      <Route path="/register" element={<MainLayout><Register /></MainLayout>} />
      
      {/* Protected routes */}
      <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
      <Route path="/my-teams" element={<MainLayout><MyTeams /></MainLayout>} />
      <Route path="/create-team/:rallyId" element={<MainLayout><CreateTeam /></MainLayout>} />
      {/* <Route path="/pick-squad" element={<MainLayout><PickSquad /></MainLayout>} />
      <Route path="/leagues" element={<MainLayout><Leagues /></MainLayout>} />
      <Route path="/profile" element={<MainLayout><Profile /></MainLayout>} /> */}
      
      {/* 404 route */}
      {/* <Route path="*" element={<MainLayout><NotFound /></MainLayout>} /> */}
    </Routes>
  </Router>
);
}

export default App;