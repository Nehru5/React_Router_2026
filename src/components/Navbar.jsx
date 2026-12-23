import React from 'react'
import { Link } from 'react-router'
const Navbar = () => {
  return (
    <>
      <div className="navbar">
        <div className="left">
          <h2>Logo</h2>
        </div>
        <div className="right">
        <Link to={"/signup"}><h2>Signup</h2></Link>
        <Link to={"/login"}><h2>Login</h2></Link>
          {/* <a href={'/login'}><h2>Login</h2></a> */}
        </div>
      </div>
    </>
  )
}

export default Navbar