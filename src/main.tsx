import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { CategorySelectionPage } from './pages/CategorySelectionPage'
import { StatsPage } from './pages/StatsPage'
import { StudyPlaceholder } from './pages/StudyPlaceholder'
import { QuizPlaceholder } from './pages/QuizPlaceholder'
import { StudyPage } from './pages/StudyPage'

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/select/:mode', element: <CategorySelectionPage /> },
  { path: '/stats', element: <StatsPage /> },
  { path: '/study/:category', element: <StudyPage /> },
  { path: '/quiz/:category', element: <QuizPlaceholder /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)


