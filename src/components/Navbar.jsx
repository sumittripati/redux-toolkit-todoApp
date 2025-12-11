import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/alltodolist">All Data</Link>
        <Link to="/addtask">Add Todo</Link>
    </div>
  )
}

export default Navbar
