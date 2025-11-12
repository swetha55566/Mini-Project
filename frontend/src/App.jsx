import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'

export default function App() {
  const isAuthed = !!localStorage.getItem('access')

  return (
    <div className="container">
      <nav className="nav">
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>
      {isAuthed && <p className="ok">Logged in</p>}
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}
