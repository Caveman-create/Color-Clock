import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Convert time to hexadecimal color code
  const getHexColor = () => {
    const hours = String(time.getHours()).padStart(2, '0')
    const minutes = String(time.getMinutes()).padStart(2, '0')
    const seconds = String(time.getSeconds()).padStart(2, '0')
    return `#${hours}${minutes}${seconds}`
  }

  const hexColor = getHexColor()

  // Calculate hand angles for analog clock
  const hours = time.getHours() % 12
  const minutes = time.getMinutes()
  const seconds = time.getSeconds()

  const secondAngle = seconds * 6 // 360 / 60 = 6 degrees per second
  const minuteAngle = minutes * 6 + seconds * 0.1 // 6 degrees per minute + smooth movement
  const hourAngle = hours * 30 + minutes * 0.5 // 360 / 12 = 30 degrees per hour + smooth movement

  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="clock-container" style={{ background: hexColor }}>
      <div className="clock-card">
        <h1 className="title">Color Clock</h1>

        <p className="date">
          {formattedDate}
        </p>

        {/* ANALOG CLOCK */}
        <div className="analog-clock">
          <svg viewBox="0 0 200 200" width="250" height="250">
            {/* Clock face */}
            <circle cx="100" cy="100" r="95" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            
            {/* Hour markers */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30) * (Math.PI / 180)
              const x1 = 100 + 85 * Math.cos(angle - Math.PI / 2)
              const y1 = 100 + 85 * Math.sin(angle - Math.PI / 2)
              const x2 = 100 + 75 * Math.cos(angle - Math.PI / 2)
              const y2 = 100 + 75 * Math.sin(angle - Math.PI / 2)
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            })}

            {/* Hour hand */}
            <line
              x1="100"
              y1="100"
              x2={100 + 45 * Math.sin((hourAngle * Math.PI) / 180)}
              y2={100 - 45 * Math.cos((hourAngle * Math.PI) / 180)}
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Minute hand */}
            <line
              x1="100"
              y1="100"
              x2={100 + 65 * Math.sin((minuteAngle * Math.PI) / 180)}
              y2={100 - 65 * Math.cos((minuteAngle * Math.PI) / 180)}
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Second hand */}
            <line
              x1="100"
              y1="100"
              x2={100 + 70 * Math.sin((secondAngle * Math.PI) / 180)}
              y2={100 - 70 * Math.cos((secondAngle * Math.PI) / 180)}
              stroke="#fbbf24"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Center dot */}
            <circle cx="100" cy="100" r="5" fill="rgba(255,255,255,0.9)" />
          </svg>
        </div>

        {/* DIGITAL TIME DISPLAY */}
        <div className="digital-time">
          {time.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          })}
        </div>

        <p className="hex-color">
          Color: <span className="hex-code">{hexColor}</span>
        </p>
      </div>
    </div>
  )
}

export default App