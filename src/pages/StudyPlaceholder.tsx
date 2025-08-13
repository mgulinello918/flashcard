import { Link, useParams } from 'react-router-dom'
import { cards } from '../data/cards'
import { Flashcard } from '../components/Flashcard'

export function StudyPlaceholder() {
  const { category } = useParams<{ category: 'animals' | 'food' | 'verbs' }>()
  const list = cards.filter(c => c.category === category)

  const first = list[0]

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell' }}>
      <h2>Study: {category}</h2>
      {first ? (
        <Flashcard spanish={first.spanish} english={first.english} />
      ) : (
        <p>No cards found for this category.</p>
      )}
      <p style={{ marginTop: 20 }}>
        <Link to="/">Back Home</Link>
      </p>
    </div>
  )
}


