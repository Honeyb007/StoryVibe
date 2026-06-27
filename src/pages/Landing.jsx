import { useState, useRef, useEffect } from 'react'
import './Landing.css'

function Landing({ onBookLoad }) {
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(true)
  const inputRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  const handleFile = (file) => {
    if (file && file.type === 'application/pdf') {
      onBookLoad(file)
    } else {
      alert('Please upload a PDF file')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-ring" />
        <p className="loader-brand">StoryVibe</p>
      </div>
    )
  }

  return (
    <div className="landing">
      <div className="landing-bg" />
      <div className="landing-overlay" />

      <div className="landing-content">
        <div className="landing-badge">AI-powered reading</div>

        <h1 className="brand">StoryVibe</h1>

        <p className="tagline">
          Every chapter has an atmosphere.<br />
          Let yours come alive.
        </p>

        <div
          className={`upload-zone ${dragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
        >
          <div className="upload-icon-wrap">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 16V4M8 8l4-4 4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>
            </svg>
          </div>
          <p className="upload-text">Drop your PDF novel here</p>
          <p className="upload-sub">or click to browse</p>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>

        <p className="upload-note">PDF supported — epub coming soon</p>

        <div className="landing-features">
          <div className="feature">
            <span className="feature-icon">🎨</span>
            <span>AI backgrounds per chapter</span>
          </div>
          <div className="feature">
            <span className="feature-icon">♪</span>
            <span>Mood-matched music</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🎧</span>
            <span>Listen mode</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing