
import React from 'react'
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">

      <h2>My Social App</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/create-post">Create Post</NavLink>

        <NavLink to="/feed">View Posts</NavLink>
      </div>

    </nav>
  )
}

export default Navbar
