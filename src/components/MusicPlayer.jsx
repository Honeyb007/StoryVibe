import { useRef, useState } from 'react'
import './MusicPlayer.css'

const MOOD_TRACKS = {
  romantic: { type: 'playlist', id: 'PLojbNNuk-W26Ovc7XQ2BrVTz1HN7acpM1' },
  tense: { type: 'video', id: 'Q6nV9Bvz0V8' },
  melancholic: { type: 'video', id: '1J5CIzQAlgY' },
  adventurous: { type: 'playlist', id: 'PLzgCsHqY7bn_4pRXqnqZPXgaA4sOYFdYU' },
  dark: { type: 'video', id: 'PDboeQfAsww' },
  peaceful: { type: 'video', id: 'lTRiuFIWV54' },
  euphoric: { type: 'video', id: 'YzPSbdMqjaw' },
  mysterious: { type: 'video', id: '2wCfd6BtNnI' },
  heartbreak: { type: 'video', id: '1J5CIzQAlgY' },
  intense: { type: 'video', id: 'Q6nV9Bvz0V8' },
}

function MusicPlayer({ mood }) {
  const [playing, setPlaying] = useState(true)
  const [expanded, setExpanded] = useState(false)
  const [mode, setMode] = useState('stream')
  const [localSrc, setLocalSrc] = useState(null)
  const [localPlaying, setLocalPlaying] = useState(false)
  const audioRef = useRef(null)
  const fileRef = useRef(null)

  const track = MOOD_TRACKS[mood] || MOOD_TRACKS.peaceful
const src = track.type === 'playlist'
  ? `https://www.youtube.com/embed/videoseries?list=${track.id}&autoplay=1&loop=1&controls=0&enablejsapi=1`
  : `https://www.youtube.com/embed/${track.id}?autoplay=1&loop=1&playlist=${track.id}&controls=0&enablejsapi=1`

  const handleLocalFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setLocalSrc(url)
    setMode('local')
    setLocalPlaying(true)
    setTimeout(() => {
      if (audioRef.current) audioRef.current.play()
    }, 100)
  }

  const toggleLocal = () => {
    if (!audioRef.current) return
    if (localPlaying) {
      audioRef.current.pause()
      setLocalPlaying(false)
    } else {
      audioRef.current.play()
      setLocalPlaying(true)
    }
  }

  return (
    <div className={`music-wrap ${expanded ? 'music-expanded' : 'music-collapsed'}`}>
      {mode === 'stream' && playing && (
        <iframe
          src={src}
          allow="autoplay"
          style={{ display: 'none' }}
          title="music"
        />
      )}

      {mode === 'local' && localSrc && (
        <audio ref={audioRef} src={localSrc} loop style={{ display: 'none' }} />
      )}

      {!expanded ? (
        <div
          className={`music-bubble ${(playing || localPlaying) ? 'music-playing' : ''}`}
          onClick={() => setExpanded(true)}
        >
          <span className="bubble-icon">♪</span>
        </div>
      ) : (
        <div className="music-card">
          <div className="music-drag-handle">
            <span className="music-mood-label">♪ {mood}</span>
            <button className="music-collapse" onClick={() => setExpanded(false)}>−</button>
          </div>

          <div className="music-mode-tabs">
            <button
              className={`mode-tab ${mode === 'stream' ? 'active' : ''}`}
              onClick={() => setMode('stream')}
            >
              Online
            </button>
            <button
              className={`mode-tab ${mode === 'local' ? 'active' : ''}`}
              onClick={() => fileRef.current.click()}
            >
              Local
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="audio/*"
              style={{ display: 'none' }}
              onChange={handleLocalFile}
            />
          </div>

          <div className="music-controls">
            {mode === 'stream' ? (
              <button className="music-btn" onClick={() => setPlaying(p => !p)}>
                {playing ? '⏸' : '▶'}
              </button>
            ) : (
              <button className="music-btn" onClick={toggleLocal}>
                {localPlaying ? '⏸' : '▶'}
              </button>
            )}
            <span className="music-vibe">
              {mode === 'local' ? 'local file' : `${mood} vibes`}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default MusicPlayer