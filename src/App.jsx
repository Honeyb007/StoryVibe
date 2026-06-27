import { useState, useEffect } from 'react'
import './App.css'
import Landing from './pages/Landing'
import Library from './pages/Library'
import Reader from './pages/Reader'
import { getAllBooks } from './utils/db'

function App() {
  const [view, setView] = useState('loading')
  const [activeBook, setActiveBook] = useState(null)

  useEffect(() => {
    const init = async () => {
      const books = await getAllBooks()
      setView(books.length > 0 ? 'library' : 'landing')
    }
    init()
  }, [])

  const handleBookLoad = async (file) => {
    const { saveBook } = await import('./utils/db')
    const entry = await saveBook(file)
    setActiveBook(entry)
    setView('reader')
  }

  const handleOpenBook = (entry) => {
    setActiveBook(entry)
    setView('reader')
  }

  const handleCloseReader = () => {
    setActiveBook(null)
    setView('library')
  }

  if (view === 'loading') {
    return (
      <div style={{ minHeight: '100vh', background: '#0A0A0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loader-ring" />
      </div>
    )
  }

  return (
    <div className="app">
      {view === 'landing' && <Landing onBookLoad={handleBookLoad} />}
      {view === 'library' && <Library onOpenBook={handleOpenBook} />}
      {view === 'reader' && activeBook && (
        <Reader book={activeBook} onClose={handleCloseReader} />
      )}
    </div>
  )
}

export default App