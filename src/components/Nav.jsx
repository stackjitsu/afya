import { NavLink } from 'react-router-dom'
import './Nav.css'
import stethoscope from '../assets/icons/stethoscope.png'

function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <div className="nav__brand">
          <img src={stethoscope} alt="SmartAfya logo" className="nav__icon" />
          <span>SmartAfya</span>
        </div>
        <nav className="nav__links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About + Facts</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Nav
