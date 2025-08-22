import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NavBar() {
  const navigate = useNavigate();
  const authed = !!localStorage.getItem('token');
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  return (
    <nav className="bg-white sticky top-0 z-10 shadow">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="text-xl font-bold">Naukri Clone</Link>
        {authed && (
          <div className="flex gap-4 text-sm">
            <Link to="/search" className="hover:underline">Jobs</Link>
            <Link to="/applications" className="hover:underline">Applications</Link>
            <Link to="/saved" className="hover:underline">Saved</Link>
            <Link to="/alerts" className="hover:underline">Alerts</Link>
            <Link to="/profile" className="hover:underline">Profile</Link>
          </div>
        )}
        <div className="flex-1" />
        {!authed ? (
          <div className="flex gap-2">
            <Link to="/login" className="btn">Login</Link>
            <Link to="/register" className="btn bg-gray-800 hover:bg-black">Register</Link>
          </div>
        ) : (
          <button onClick={logout} className="btn bg-red-600 hover:bg-red-700">Logout</button>
        )}
      </div>
    </nav>
  )
}
