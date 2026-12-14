import type { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import RequireAuth from './components/auth/RequireAuth';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import CreateTeam from './pages/CreateTeam';
import MyTeams from './pages/MyTeams';
import RallyDetail from './pages/RallyDetail';
import Standings from './pages/Standings';
import Leagues from './pages/Leagues';
import LeagueDetail from './pages/LeagueDetail';
import Admin from './pages/Admin';
import Rules from './pages/Rules';
import NotFound from './pages/NotFound';

const page = (element: ReactNode) => <MainLayout>{element}</MainLayout>;
const authed = (element: ReactNode) => <RequireAuth>{page(element)}</RequireAuth>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={page(<Home />)} />
        <Route path="/login" element={page(<Login />)} />
        <Route path="/register" element={page(<Register />)} />
        <Route path="/forgot-password" element={page(<ForgotPassword />)} />
        <Route path="/reset-password" element={page(<ResetPassword />)} />
        <Route path="/rules" element={page(<Rules />)} />
        <Route path="/standings" element={page(<Standings />)} />
        <Route path="/rallies/:id" element={page(<RallyDetail />)} />

        <Route path="/dashboard" element={authed(<Dashboard />)} />
        <Route path="/my-teams" element={authed(<MyTeams />)} />
        <Route path="/create-team/:rallyId" element={authed(<CreateTeam />)} />
        <Route path="/leagues" element={authed(<Leagues />)} />
        <Route path="/leagues/:id" element={authed(<LeagueDetail />)} />
        <Route path="/admin" element={authed(<Admin />)} />

        <Route path="*" element={page(<NotFound />)} />
      </Routes>
    </Router>
  );
}

export default App;
