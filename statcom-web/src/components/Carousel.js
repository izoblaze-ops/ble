import React, { useEffect, useState } from 'react'
import './Carousel.css'

const slides = [
  {
    title: 'Create the project',
    text: 'Start with Yarn and Create React App to make your app folder.',
    badge: 'Step 1',
  },
  {
    title: 'Run the app',
    text: 'Open the folder and start the development server to preview your work.',
    badge: 'Step 2',
  },
  {
    title: 'Edit and style',
    text: 'Change files, add text, and use CSS to make the page look better.',
    badge: 'Step 3',
  },
]

function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [])

  const goToSlide = (index) => setActiveIndex(index)

  return React.createElement(
    'section',
    { className: 'carousel-card', 'aria-label': 'Beginner tutorial carousel' },
    React.createElement(
      'div',
      { className: 'carousel-slide active' },
      React.createElement('span', { className: 'slide-badge' }, slides[activeIndex].badge),
      React.createElement('h3', null, slides[activeIndex].title),
      React.createElement('p', null, slides[activeIndex].text)
    ),
    React.createElement(
      'div',
      { className: 'carousel-controls' },
      React.createElement(
        'button',
        { type: 'button', onClick: () => goToSlide((activeIndex - 1 + slides.length) % slides.length) },
        'Prev'
      ),
      React.createElement(
        'div',
        { className: 'dots', 'aria-label': 'Slide indicators' },
        ...slides.map((slide, index) =>
          React.createElement('button', {
            key: slide.title,
            type: 'button',
            className: index === activeIndex ? 'dot active-dot' : 'dot',
            onClick: () => goToSlide(index),
            'aria-label': `Go to slide ${index + 1}`,
          })
        )
      ),
      React.createElement(
        'button',
        { type: 'button', onClick: () => goToSlide((activeIndex + 1) % slides.length) },
        'Next'
      )
    )
  )
}

export default Carousel
