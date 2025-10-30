// src/App.tsx
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '16px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <h1 style={{ margin: 0 }}>Mini Event Finder</h1>
        <nav>
          <Link to="/" style={{ marginRight: 12 }}>
            Events
          </Link>
          <Link to="/create">Create Event</Link>
        </nav>
      </header>

      {/* Page content */}
      <main>
        <Outlet />
      </main>
    </div>
  )
}
