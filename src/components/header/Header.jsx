import React, {useState} from 'react'
import logo from './../../img/icons/Vector (1).svg'
import './header.scss'

function Header() {
  const [open, setOpen] = useState(true)

  const toggleMenu = function() {
    setOpen(!open)
  }

  return (
  <header id='headerFashion' className="header">
  <div className="header__container container">
  <div className="header__logo">
    <img src={logo} alt="logo" className='logo'/>
    <span >Fashion</span>
  </div>
  <button
    className={`burger btn-hover ${open ? 'active' : ""}`}
    aria-label='Открыть меню'
    onClick={toggleMenu}
    >
    <span></span>
    <span></span>
    <span></span>
  </button>
  {open && (
  <nav className={`nav ${open ? 'active' : ""}`}>
    <ul>
      <li className='link-hover'><a href="#footerCatalog">CATALOGUE</a></li>
      <li className='link-hover'><a href="#headerFashion">FASHION</a></li>
      <li className='link-hover'><a href="#youngFavourite">FAVOURITE</a></li>
      <li className='link-hover'><a href="#paydayLifestyle">LIFESTYLE</a></li>
      </ul>
      <button className='header__button btn-hover'>SIGN UP</button>
  </nav>
  )}
    </div>
  </header>
  )
}

export default Header