import React, { useState } from "react"
import "../components/Navbar.css"
import logo from "../assets/logo.png"
import { IoLocationOutline } from "react-icons/io5"
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa"
import { NavLink, Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedDistrict, setSelectedDistrict] = useState("Namangan sh.")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const districts = [
    "Namangan sh.",
    "Chust",
    "Kosonsoy",
    "Pop",
    "Chortoq",
    "Uychi",
    "Uchqo'rg'on",
    "Yangiqo'rg'on",
    "Norin",
    "Mingbuloq",
    "To'raqo'rg'on",
    "Davlatobod",
    "Yangi Namangan",
  ]

  const toggleDropdown = () => setIsOpen((value) => !value)
  const handleSelect = (district) => {
    setSelectedDistrict(district)
    setIsOpen(false)
  }
  const toggleMenu = () => setIsMenuOpen((value) => !value)
  const closeMobileMenu = () => setIsMenuOpen(false)

  const handleLogout = () => {
    logout()
    closeMobileMenu()
    navigate("/")
  }

  const navItems = [
    { to: "/", label: "Bosh sahifa", end: true },
    { to: "/drugs", label: "Dori-darmonlar" },
    { to: "/pharmacy", label: "Dorixonalar" },
    { to: "/promotions", label: "Aksiyalar" },
    { to: "/help", label: "Yordam" },
  ]

  return (
    <div>
      <div className="container">
        <div className="navbar">
          <div className="logo">
            <Link to="/" aria-label="ARZONFARM bosh sahifa">
              <img src={logo} alt="Arzonfarm Logo" />
            </Link>
            <Link to="/" className="logo-title">ARZONFARM</Link>
          </div>

          <div className="dropdown-wrapper">
            <div className="menu" onClick={toggleDropdown} role="button" tabIndex={0} onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") toggleDropdown()
            }}>
              <IoLocationOutline className="loc-icon" />
              <p>{selectedDistrict}</p>
              <FaChevronDown className={`arrow-icon ${isOpen ? "rotate" : ""}`} />
            </div>

            {isOpen && (
              <ul className="dropdown-menu">
                {districts.map((district) => (
                  <li
                    key={district}
                    className={selectedDistrict === district ? "active-district" : ""}
                    onClick={() => handleSelect(district)}
                  >
                    {district}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav className={`items ${isMenuOpen ? "active" : ""}`} aria-label="Asosiy navigatsiya">
            <ul>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`btn-buttons ${isMenuOpen ? "active" : ""}`}>
            {user ? (
              <>
                <Link to="/profile" className="btn-buttons1" onClick={closeMobileMenu}>
                  Profil
                </Link>
                <button type="button" className="btn-buttons2" onClick={handleLogout}>
                  Chiqish
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-buttons1" onClick={closeMobileMenu}>
                  Kirish
                </Link>
                <Link to="/register" className="btn-buttons2" onClick={closeMobileMenu}>
                  Ro'yxatdan o'tish
                </Link>
              </>
            )}
          </div>

          <button type="button" className="hamburger" onClick={toggleMenu} aria-label="Menyuni ochish">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      <div className="contr"></div>
    </div>
  )
}

export default Navbar
