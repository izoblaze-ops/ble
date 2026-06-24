import React from 'react'
import './Header.css'

const navItems = [
  { label: 'Steps', href: '#steps' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Header({ theme, onToggleTheme }) {
  return React.createElement(
    'header',
    { className: 'site-header' },
    React.createElement(
      'a',
      { className: 'brand', href: '#' },
      'Beginner Web Guide'
    ),
    React.createElement(
      'div',
      { className: 'header-actions' },
      React.createElement(
        'nav',
        { className: 'site-nav', 'aria-label': 'Primary navigation' },
        ...navItems.map((item) =>
          React.createElement('a', { key: item.label, href: item.href }, item.label)
        )
      ),
      React.createElement(
        'button',
        { type: 'button', className: 'theme-toggle', onClick: onToggleTheme },
        theme === 'light' ? '🌙 Dark' : '☀️ Light'
      )
    )
  )
}

export default Header
