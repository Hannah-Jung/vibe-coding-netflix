import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import LoadingScreen from './components/LoadingScreen'
import Header from './components/Header'
import HomePage from './components/HomePage'
import MovieSection from './components/MovieSection'
import TVShowList from './components/TVShowList'
import MyList from './components/MyList'
import MovieDetail from './components/MovieDetail'
import NotFound from './components/NotFound'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [showClickButton, setShowClickButton] = useState(true)
  const [showLoading, setShowLoading] = useState(false)
  const [isLoadingHidden, setIsLoadingHidden] = useState(false)
  const location = useLocation()

  // Play sound and start animation
  const startLoadingAnimation = () => {
    // Play sound
    try {
      const audio = new Audio(
        "https://www.myinstants.com/media/sounds/nouveau-jingle-netflix.mp3"
      )
      audio.volume = 0.5
      audio.play().catch(() => {
        // Audio play failed
      })
    } catch (error) {
      // Audio not available
    }

    // Show loading screen
    setIsLoadingHidden(false)
    setShowLoading(true)

    // Wait for scale animation to complete (1.3s) plus a bit more
    setTimeout(() => {
      setIsLoadingHidden(true)
      // Remove loading screen after fade out
      setTimeout(() => {
        setShowLoading(false)
      }, 500)
    }, 2000)
  }

  const handleClickMe = () => {
    // Hide button and start loading animation
    setShowClickButton(false)
    startLoadingAnimation()
  }

  return (
    <div className="app-container">
      {showClickButton && (
        <div className="click-me-screen">
          <button className="click-me-button" onClick={handleClickMe}>
            WELCOME TO
          </button>
        </div>
      )}
      {showLoading && (
        <LoadingScreen isHidden={isLoadingHidden} />
      )}
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={
            <>
              <MovieSection 
                title="Now Playing" 
                apiEndpoint="https://api.themoviedb.org/3/movie/now_playing"
              />
              <MovieSection 
                title="Popular" 
                apiEndpoint="https://api.themoviedb.org/3/movie/popular"
              />
              <MovieSection 
                title="Top Rated" 
                apiEndpoint="https://api.themoviedb.org/3/movie/top_rated"
              />
              <MovieSection 
                title="Upcoming" 
                apiEndpoint="https://api.themoviedb.org/3/movie/upcoming"
              />
            </>
          } />
          <Route path="/tv" element={<TVShowList />} />
          <Route path="/mylist" element={<MyList />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/tv/:id" element={<MovieDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

