import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlay, faInfoCircle } from '@fortawesome/free-solid-svg-icons'
import { Badge } from 'react-bootstrap'
import { useMyList } from '../context/MyListContext'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original"

const genreMap = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western"
}

const HeroBanner = () => {
  const navigate = useNavigate()
  const [featuredMovie, setFeaturedMovie] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        const apiUrl = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
        const response = await fetch(apiUrl)

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        // Get first movie with backdrop image
        const movieWithBackdrop = data.results.find(m => m.backdrop_path) || data.results[0]
        setFeaturedMovie(movieWithBackdrop)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching featured movie:', error)
        setLoading(false)
      }
    }

    fetchFeaturedMovie()
  }, [])

  if (loading || !featuredMovie) {
    return <div className="hero-banner-loading"></div>
  }

  const backdropPath = featuredMovie.backdrop_path
    ? `${IMAGE_BASE_URL}${featuredMovie.backdrop_path}`
    : null

  const releaseYear = featuredMovie.release_date
    ? new Date(featuredMovie.release_date).getFullYear()
    : ""

  const rating = featuredMovie.vote_average ? featuredMovie.vote_average.toFixed(1) : "N/A"
  const popularity = featuredMovie.popularity ? Math.round(featuredMovie.popularity) : "N/A"
  const overview = featuredMovie.overview || ""
  const title = featuredMovie.title || featuredMovie.name

  const genres = featuredMovie.genre_ids 
    ? featuredMovie.genre_ids.slice(0, 4).map(id => genreMap[id]).filter(Boolean)
    : []

  const handlePlayClick = () => {
    console.log("Play clicked for:", title)
  }

  const handleMoreInfoClick = () => {
    if (featuredMovie) {
      navigate(`/movie/${featuredMovie.id}`)
    }
  }

  return (
    <div className="hero-banner">
      {backdropPath ? (
        <img
          src={backdropPath}
          alt={title}
          className="hero-banner-backdrop"
        />
      ) : (
        <div className="hero-banner-backdrop hero-banner-placeholder"></div>
      )}
      <div className="hero-banner-overlay"></div>
      <div className="hero-banner-content">
        <h1 className="hero-banner-title">{title}</h1>
        <div className="hero-banner-meta">
          {releaseYear && <span className="hero-meta-item">{releaseYear}</span>}
          <span className="hero-meta-item">⭐{rating}</span>
          <span className="hero-meta-item">🔥{popularity}</span>
        </div>
        {genres.length > 0 && (
          <div className="hero-banner-genres">
            {genres.map((genre, index) => (
              <Badge key={index} bg="secondary" pill className="hero-genre-badge">
                {genre}
              </Badge>
            ))}
          </div>
        )}
        <p className="hero-banner-overview">{overview}</p>
        <div className="hero-banner-actions">
          <button className="hero-play-button" onClick={handlePlayClick}>
            <FontAwesomeIcon icon={faPlay} />
            <span>Play</span>
          </button>
          <button className="hero-info-button" onClick={handleMoreInfoClick}>
            <FontAwesomeIcon icon={faInfoCircle} />
            <span>More Info</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroBanner

