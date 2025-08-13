import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { cards as allCards } from '../data/cards'
import { Flashcard } from '../components/Flashcard'

type Category = 'animals' | 'food' | 'verbs'

export function StudyPage() {
  const navigate = useNavigate()
  const { category } = useParams<{ category: Category }>()
  const cards = useMemo(() => allCards.filter(c => c.category === category), [category])

  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [wrongSet, setWrongSet] = useState<Set<number>>(new Set())

  const current = cards[index]

  const handleMark = (isRight: boolean) => {
    if (!current) return
    const nextWrong = new Set(wrongSet)
    if (isRight) {
      nextWrong.delete(index)
    } else {
      nextWrong.add(index)
    }
    setWrongSet(nextWrong)
    setFlipped(false)
    if (index < cards.length - 1) {
      setIndex(i => i + 1)
    } else {
      navigate('/select/study', { replace: true })
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell' }}>
      <h2>Study: {category}</h2>
      {current ? (
        <>
          <Flashcard spanish={current.spanish} english={current.english} flipped={flipped} onToggle={() => setFlipped(f => !f)} />
          {flipped && (
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <button onClick={() => handleMark(true)} style={{ backgroundColor: '#16a34a', color: 'white', padding: '10px 14px', border: 'none', borderRadius: 8 }}>I got it right</button>
              <button onClick={() => handleMark(false)} style={{ backgroundColor: '#dc2626', color: 'white', padding: '10px 14px', border: 'none', borderRadius: 8 }}>I got it wrong</button>
            </div>
          )}
          <div style={{ marginTop: 12, color: '#666' }}>
            Card {index + 1} / {cards.length}
          </div>
        </>
      ) : (
        <p>No cards found for this category.</p>
      )}
      <p style={{ marginTop: 20 }}>
        <Link to="/">Back Home</Link>
      </p>
    </div>
  )
}


