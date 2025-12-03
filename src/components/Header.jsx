import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const currentView = location.pathname
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Close mobile menu when view changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [currentView])

  // Close mobile menu when clicking outside (mobile only)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && window.innerWidth <= 768) {
        const nav = document.querySelector('.main-nav')
        const hamburgerButton = document.querySelector('.hamburger-button')
        
        // Check if click is outside nav and hamburger button
        const clickedOutside = 
          (nav && !nav.contains(event.target)) &&
          (hamburgerButton && !hamburgerButton.contains(event.target))
        
        if (clickedOutside) {
          setIsMobileMenuOpen(false)
        }
      }
    }

    if (isMobileMenuOpen) {
      // Use setTimeout to avoid immediate closure when opening menu
      const timer = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside)
      }, 100)

      return () => {
        clearTimeout(timer)
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogoClick = (e) => {
    e.preventDefault()
    navigate('/')
    // Scroll to top smoothly
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleTVShowsClick = (e) => {
    e.preventDefault()
    navigate('/tv')
    // Scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    // Close mobile menu
    setIsMobileMenuOpen(false)
  }

  const handleMoviesClick = (e) => {
    e.preventDefault()
    navigate('/movies')
    // Scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    // Close mobile menu
    setIsMobileMenuOpen(false)
  }

  const handleMyListClick = (e) => {
    e.preventDefault()
    navigate('/mylist')
    // Scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    // Close mobile menu
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className={isScrolled ? 'scrolled' : ''}>
      <div className="header-content">
        <h1 className="logo" onClick={handleLogoClick}>NETFLIX</h1>
        <div className="header-right">
          <button 
            className="hamburger-button"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
          </button>
          <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link 
              to="/movies"
              className={`nav-link ${currentView === '/movies' ? 'active' : ''}`}
              onClick={handleMoviesClick}
            >
              Movies
            </Link>
            <Link 
              to="/tv"
              className={`nav-link ${currentView === '/tv' ? 'active' : ''}`}
              onClick={handleTVShowsClick}
            >
              TV Shows
            </Link>
            <Link 
              to="/mylist"
              className={`nav-link ${currentView === '/mylist' ? 'active' : ''}`}
              onClick={handleMyListClick}
            >
              My List
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
