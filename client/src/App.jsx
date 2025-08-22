import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import JobSearch from './pages/JobSearch.jsx'
import JobDetails from './pages/JobDetails.jsx'
import Profile from './pages/Profile.jsx'
import Applications from './pages/Applications.jsx'
import SavedJobs from './pages/SavedJobs.jsx'
import Alerts from './pages/Alerts.jsx'

function PrivateRoute({ children }) {
  const authed = !!localStorage.getItem('token');
  const location = useLocation();
  if (!authed) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}

export default function App() {
  return (
    <div>
      <NavBar />
      <div className="max-w-5xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/search" element={<PrivateRoute><JobSearch/></PrivateRoute>} />
          <Route path="/jobs/:id" element={<PrivateRoute><JobDetails/></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile/></PrivateRoute>} />
          <Route path="/applications" element={<PrivateRoute><Applications/></PrivateRoute>} />
          <Route path="/saved" element={<PrivateRoute><SavedJobs/></PrivateRoute>} />
          <Route path="/alerts" element={<PrivateRoute><Alerts/></PrivateRoute>} />
        </Routes>
      </div>
    </div>
  )
}
