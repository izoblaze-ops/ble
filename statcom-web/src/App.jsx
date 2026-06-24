import { useEffect, useState } from 'react'
import Header from './components/Header'
import Carousel from './components/Carousel'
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
      <Header theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />

      <section className="hero-card">
        <p className="eyebrow">Beginner Tutorial</p>
        <h1>How to build this website step by step.</h1>
        <p className="lead">
          These are the simple beginner-friendly steps to create your own web page using React with Yarn and Create React App.
        </p>
        <div className="actions">
          <a className="primary" href="#steps">
            View steps
          </a>
          <a className="secondary" href="https://vite.dev/guide/" target="_blank" rel="noreferrer">
            Learn more
          </a>
        </div>
        <div className="status-pill">Easy, clear, and beginner-friendly.</div>
      </section>

      <Carousel />

      <section className="feature-grid" id="steps" aria-label="Tutorial steps">
        <article>
          <h2>1. Create the project</h2>
          <p>Use Yarn with Create React App to create a new React project in your folder.</p>
          <code className="tutorial-code">yarn create react-app stratcom</code>
        </article>
        <article>
          <h2>2. Open the app</h2>
          <p>Go into the project folder and run the development server with Yarn.</p>
          <code className="tutorial-code">cd stratcom</code>
          <code className="tutorial-code">yarn start</code>
        </article>
        <article>
          <h2>3. Edit the page</h2>
          <p>Change the main file to add text, buttons, and sections.</p>
        </article>
        <article>
          <h2>4. Add styling</h2>
          <p>Use CSS to make the page look neat and attractive.</p>
        </article>
        <article>
          <h2>5. Test your work</h2>
          <p>Open the preview in the browser and check everything carefully.</p>
        </article>
        <article>
          <h2>6. Share your website</h2>
          <p>Build the project and publish it online when you are ready.</p>
        </article>
      </section>

      <section className="info-panel" id="about">
        <h2>Why this tutorial is simple</h2>
        <p>
          It breaks the web-building process into short, easy steps so beginners can understand
          how everything fits together.
        </p>
      </section>

      <section className="contact-card" id="contact">
        <h2>Ready to create your own web page?</h2>
        <p>Follow these steps, practice often, and your website will become easier to build each time.</p>
      </section>
    </main>
  )
}

export default App
