import './App.css'

function App() {
  return (
    <main className="app-shell">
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
      </section>

      <section className="feature-grid" aria-label="Highlights">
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
    </main>
  )
}

export default App
