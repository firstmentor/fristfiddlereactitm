import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      <nav className='navbar bg-dark navbar-dark navbar-expand-md fixed-top'>
        <div className='container-fluid'>
          <Link to="/" className='navbar-brand'>
            <img src="https://pn-paul.netlify.app/image/ff-logo-02.png" alt="logo" className='weblogo' />
          </Link>
          {/* mobile view */}
          <button className="navbar-toggler"  data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className='navbar-toggler-icon'></span>
          </button>

          {/* menu start */}
          <div className='navbar-collapse collapse' id='navbarNav'>
            <ul className='navbar-nav ms-auto text-center'>
              <li><Link to="/" className='active nav-link'>Home</Link></li>
              <li><Link to="/about" className='nav-link'>About</Link></li>
              <li><Link to="/brand" className='nav-link'>Brand</Link></li>
              <li><Link to="/contact" className='nav-link'>Contact</Link></li>
            </ul>

          </div>

        </div>
        {/* container-fluid */}
      </nav>
    </>
  )
}

export default Header
