import { Link } from 'react-router-dom'

export function StatsPage() {
  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell' }}>
      <h2>Statistics</h2>
      <p>Stats will appear here in a later phase.</p>
      <p>
        <Link to="/">Back Home</Link>
      </p>
    </div>
  )
}


