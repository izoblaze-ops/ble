import React from 'react'
import './header.css'

function Header() {
  const navItems = ['Home', 'About', 'Tutorial', 'Contact']

  return React.createElement(
    'header',
    { className: 'site-header' },
    React.createElement(
      'a',
      { className: 'brand', href: '#' },
      'Stratcom'
    ),
    React.createElement(
      'nav',
      { className: 'nav-links', 'aria-label': 'Main navigation' },
      ...navItems.map((item) =>
        React.createElement('a', { key: item, href: `#${item.toLowerCase()}` }, item)
      )
    )
  )
}

export default Header
