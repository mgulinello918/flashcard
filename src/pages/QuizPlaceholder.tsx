import { Link, useParams } from 'react-router-dom'

export function QuizPlaceholder() {
  const { category } = useParams<{ category: 'animals' | 'food' | 'verbs' }>()

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell' }}>
      <h2>Quiz: {category}</h2>
      <p>Quiz UI will be implemented in Phase 4.</p>
      <p>
        <Link to="/">Back Home</Link>
      </p>
    </div>
  )
}


