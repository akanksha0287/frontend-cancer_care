import React from 'react'
import { Link } from 'react-router-dom'
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className='nav'>
      <Link to="/dashboard">Dashboard</Link> |
      <Link to="/hospitals">Hospitals</Link> |
      <Link to="/medicines">Medicines</Link> |
      <Link to="/ngos">NGOs</Link>
    </nav>
  )
}

export default Navbar