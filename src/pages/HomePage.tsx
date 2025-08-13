import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell' }}>
      <h1>Spanish Flashcards</h1>
      <p>Welcome! Choose a mode to get started.</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link to="/select/study">
          <button style={{ backgroundColor: '#16a34a', color: 'white', padding: '10px 14px', border: 'none', borderRadius: 8 }}>Study Mode</button>
        </Link>
        <Link to="/select/quiz">
          <button style={{ backgroundColor: '#2563eb', color: 'white', padding: '10px 14px', border: 'none', borderRadius: 8 }}>Quiz Mode</button>
        </Link>
        <Link to="/stats">
          <button style={{ backgroundColor: '#dc2626', color: 'white', padding: '10px 14px', border: 'none', borderRadius: 8 }}>Stats Page</button>
        </Link>
      </div>
    </div>
  )
}


