
import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
<nav>
    <Link to="/">Dashboard</Link>
    <Link to="/home">Home</Link>
    <Link to="/referel">Referel</Link>
</nav>
         </div>
  )
}

export default Navbar;
