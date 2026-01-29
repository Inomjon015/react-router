import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      <div className='navbar'>
        <Link>Logo</Link>
        <ul className='navbar'>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/servis'>Servis</Link></li>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            
        </ul>
      </div>
    </div>
  )
}
