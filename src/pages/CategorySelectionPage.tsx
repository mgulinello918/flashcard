import { Link, useParams } from 'react-router-dom'

const categories = [
  { id: 'animals', name: 'Animals' },
  { id: 'food', name: 'Food' },
  { id: 'verbs', name: 'Verbs' },
]

export function CategorySelectionPage() {
  const { mode } = useParams<{ mode: 'study' | 'quiz' }>()

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell' }}>
      <h2>Select a Category</h2>
      <p>Mode: <strong>{mode}</strong></p>
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 10 }}>
        {categories.map(c => (
          <li key={c.id}>
            <Link to={`/${mode}/${c.id}`}>
              <button style={{ width: '100%', textAlign: 'left', padding: 12 }}>{c.name}</button>
            </Link>
          </li>
        ))}
      </ul>
      <p>
        <Link to="/">Back Home</Link>
      </p>
    </div>
  )
}


