import { useState, useRef } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

const BASE_SERVE = 'MrFlurry, coming right up!'

const TOPPINGS = [
  { id: 'oreo', name: 'Oreo', emoji: '\u{1F36A}', color: '#3B2F2F', describe: 'Sprinkled with Oreos!' },
  { id: 'twix', name: 'Twix', emoji: '\u{1F36B}', color: '#C6893F', describe: 'Twix-ed up!' },
  { id: 'daim', name: 'Daim', emoji: '\u{1F36C}', color: '#8B0000', describe: 'With some Daim crunch!' },
  { id: 'marabou', name: 'Marabou', emoji: '\u{1F7E4}', color: '#5C3317', describe: 'With love from Marabou!' },
  { id: 'aftereight', name: 'After Eight', emoji: '\u{1F33F}', color: '#2E8B57', describe: 'Fresh, Minty, sweet After Eight on top!' },
]

function App() {
  const [hasBase, setHasBase] = useState(false)
  const [added, setAdded] = useState([])
  const [served, setServed] = useState(false)
  const [serveMessage, setServeMessage] = useState('')
  const [description, setDescription] = useState('')
  const iceCreamRef = useRef(null)

  const scale = 1 + added.length * 0.15

  const fireConfetti = () => {
    if (!iceCreamRef.current) return
    const rect = iceCreamRef.current.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { x, y },
      colors: ['#DA291C', '#FFC72C', '#FFFFFF', '#27251F', '#ff6b6b'],
      gravity: 0.8,
    })
  }

  const handleFreshIceCream = () => {
    setHasBase(true)
    setAdded([])
    setServed(false)
    setServeMessage('')
    setDescription('A fresh MrFlurry base')
  }

  const handleAddTopping = (topping) => {
    if (!hasBase || added.includes(topping.id) || served) return
    setAdded((prev) => [...prev, topping.id])
    setDescription((prev) => prev + ' \u2022 ' + topping.describe)
    setTimeout(fireConfetti, 100)
  }

  const handleServe = () => {
    if (!hasBase || served) return
    // Build serve string just like the C# decorators:
    // each topping prepends its name → "Daim Oreo MrFlurry, coming right up!"
    let msg = BASE_SERVE
    for (const id of added) {
      const t = TOPPINGS.find(tp => tp.id === id)
      msg = t.name + ' ' + msg
    }
    setServed(true)
    setServeMessage(msg)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-m">m</span>
          <span className="logo-text">MrFlurry Machine</span>
        </div>
      </header>

      <main className="main">
        {/* LEFT - Ice Cream Display */}
        <div className="ice-cream-side">
          <div className="ice-cream-area">
            {!hasBase ? (
              <div className="empty-state">
                <div className="empty-ice-cream">{'\u{1F366}'}</div>
                <p>Press <strong>"Fresh Ice Cream"</strong> to start!</p>
              </div>
            ) : (
              <div className="ice-cream-display">
                <div
                  ref={iceCreamRef}
                  className={`ice-cream ${served ? 'served' : ''}`}
                  style={{ transform: `scale(${scale})` }}
                >
                  <div className="ice-cream-icon">{'\u{1F366}'}</div>
                  <div className="toppings-on-cream">
                    {added.map((id) => {
                      const t = TOPPINGS.find((tp) => tp.id === id)
                      return (
                        <span key={id} className="topping-badge" title={t.name}>
                          {t.emoji}
                        </span>
                      )
                    })}
                  </div>
                </div>
                <div className="description-box">
                  <p>{description}</p>
                </div>
                {served && (
                  <div className="serve-message">
                    <p>{serveMessage}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT - Machine */}
        <div className="machine-side">
          <div className="machine">
            <div className="machine-top">
              <div className="machine-logo">MrFlurry<br />Machine</div>
            </div>
            <div className="machine-body">
              <button
                className={`btn btn-fresh ${hasBase && !served ? 'btn-disabled' : ''}`}
                onClick={handleFreshIceCream}
                disabled={hasBase && !served}
              >
                {'\u{1F366}'} Fresh Ice Cream
              </button>

              <div className="btn-divider">TOPPINGS</div>

              {TOPPINGS.map((topping) => {
                const isAdded = added.includes(topping.id)
                const isDisabled = !hasBase || isAdded || served
                return (
                  <button
                    key={topping.id}
                    className={`btn btn-topping ${isAdded ? 'added' : ''} ${isDisabled && !isAdded ? 'btn-disabled' : ''}`}
                    style={{ '--topping-color': topping.color }}
                    onClick={() => handleAddTopping(topping)}
                    disabled={isDisabled}
                  >
                    {topping.emoji} {topping.name}
                    {isAdded && <span className="checkmark"> {'\u2713'}</span>}
                  </button>
                )
              })}

              <div className="btn-divider">READY?</div>

              <button
                className={`btn btn-serve ${!hasBase || served ? 'btn-disabled' : ''}`}
                onClick={handleServe}
                disabled={!hasBase || served}
              >
                {'\u{1F389}'} Serve it!
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
