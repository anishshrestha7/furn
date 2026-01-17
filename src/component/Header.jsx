import React from 'react'
import logo from "../assets/image/arrival/logo.png"
import { Link } from 'react-router-dom'
function Header() {
  return (
    <>
 
  <header className="bg">
    <div className="container ">
      <ul>
        <li style={{color: 'orange', fontSize: 12}}>Default Welcome Message</li>
      </ul>
      <ul>
        <li>English</li>
        <li>Usd</li>
      </ul>
    </div>
  </header>
  <div className="nav">
    <div className="container padding1">
      <ul>
        <li><img width="160px" src={logo} alt /></li>
      </ul>
      <ul className="ccd">
        <li className="ccc"><i className="fa-solid fa-magnifying-glass" /> </li>
        <li className="ccc ddd"><i className="fa-regular fa-user" /> </li>
        <span className="relative ">
          <li className="ccc fin"><i className="fa-solid fa-cart-arrow-down" /></li>
          <span className="nofi">0</span>
        </span>
      </ul>
    </div>
  </div>
  <nav className="bg1 padding">
    <div className="container">
      <ul className="flex1 gap1">
        <li className="rrr"><Link to="/">Home</Link></li>
        <li className="rrr"><Link to="/about">About</Link></li>
        <li><a href>Home Furniture</a></li>
        <li><a href>Office Furniture</a></li>
        <li><a href>Hospital Furniture</a></li>
        <li><a href>Contact</a></li>
      </ul>
    </div>
  </nav>
 

    </>
  )
}

export default Header