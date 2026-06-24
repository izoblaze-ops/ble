import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('statcom-theme') || 'light'
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('statcom-theme', theme)
  }, [theme])

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#">
          Statcom
        </a>
        <div className="topbar-actions">
          <nav className="topnav" aria-label="Primary navigation">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      <section className="hero-card">
        <p className="eyebrow">Statcom Web</p>
        <h1>Build modern web experiences with confidence.</h1>
        <p className="lead">
          This React + Vite app is ready for your content, product page, or next project.
        </p>
        <div className="actions">
          <a className="primary" href="https://react.dev" target="_blank" rel="noreferrer">
            Get started
          </a>
          <a className="secondary" href="https://vite.dev/guide/" target="_blank" rel="noreferrer">
            Read docs
          </a>
        </div>
        <div className="status-pill">Live preview ready for your next idea.</div>
      </section>

      <section className="feature-grid" id="features" aria-label="Highlights">
        <article>
          <h2>Fast setup</h2>
          <p>Vite gives you a quick development cycle and instant feedback.</p>
        </article>
        <article>
          <h2>Flexible UI</h2>
          <p>Easy to tailor for dashboards, landing pages, and product demos.</p>
        </article>
        <article>
          <h2>Ready to grow</h2>
          <p>Start with this shell and add features as your app expands.</p>
        </article>
      </section>

      <section className="info-panel" id="about">
        <h2>Why this starter works</h2>
        <p>
          It gives you a clean layout, simple navigation, and a solid base for building your
          own product experience.
        </p>
      </section>

      <section className="contact-card" id="contact">
        <h2>Let’s build something useful</h2>
        <p>Use this as the foundation for your app, landing page, or client demo.</p>
      </section>
    </main>
  )
}

export default App
