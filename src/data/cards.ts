export type QuizConfig =
  | { type: 'multiple-choice'; options: string[] }
  | { type: 'fill-in' }

export type Flashcard = {
  category: 'animals' | 'food' | 'verbs'
  spanish: string
  english: string
  quiz: QuizConfig
}

export const cards: Flashcard[] = [
  // Animals
  { category: 'animals', spanish: 'el gato', english: 'the cat', quiz: { type: 'multiple-choice', options: ['the dog', 'the house', 'the cat', 'the bird'] } },
  { category: 'animals', spanish: 'el perro', english: 'the dog', quiz: { type: 'multiple-choice', options: ['the dog', 'the cat', 'the fish', 'the cow'] } },
  { category: 'animals', spanish: 'el pájaro', english: 'the bird', quiz: { type: 'multiple-choice', options: ['the bird', 'the horse', 'the cow', 'the sheep'] } },

  // Food
  { category: 'food', spanish: 'la manzana', english: 'the apple', quiz: { type: 'multiple-choice', options: ['the apple', 'the bread', 'the cheese', 'the milk'] } },
  { category: 'food', spanish: 'el pan', english: 'the bread', quiz: { type: 'multiple-choice', options: ['the water', 'the bread', 'the banana', 'the rice'] } },
  { category: 'food', spanish: 'el queso', english: 'the cheese', quiz: { type: 'multiple-choice', options: ['the cheese', 'the soup', 'the tomato', 'the salad'] } },

  // Verbs
  { category: 'verbs', spanish: 'comer', english: 'to eat', quiz: { type: 'multiple-choice', options: ['to run', 'to eat', 'to read', 'to drink'] } },
  { category: 'verbs', spanish: 'beber', english: 'to drink', quiz: { type: 'multiple-choice', options: ['to swim', 'to write', 'to drink', 'to sing'] } },
  { category: 'verbs', spanish: 'leer', english: 'to read', quiz: { type: 'multiple-choice', options: ['to read', 'to dance', 'to walk', 'to sleep'] } },
]


