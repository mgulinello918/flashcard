import { useState } from 'react'

type Props = {
  spanish: string
  english: string
  flipped?: boolean
  onToggle?: () => void
}

export function Flashcard({ spanish, english, flipped: controlledFlipped, onToggle }: Props) {
  const [uncontrolledFlipped, setUncontrolledFlipped] = useState(false)
  const isControlled = typeof controlledFlipped === 'boolean'
  const flipped = isControlled ? controlledFlipped! : uncontrolledFlipped

  const handleToggle = () => {
    if (onToggle) {
      onToggle()
      return
    }
    setUncontrolledFlipped(f => !f)
  }

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 24, textAlign: 'center', cursor: 'pointer' }} onClick={handleToggle}>
      <div style={{ fontSize: 28, minHeight: 40 }}>
        {flipped ? english : spanish}
      </div>
    </div>
  )
}


