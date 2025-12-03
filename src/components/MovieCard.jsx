import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons'
import { faPlay, faInfoCircle } from '@fortawesome/free-solid-svg-icons'
import { Badge } from 'react-bootstrap'
import { useMyList } from '../context/MyListContext'

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

const formatReleaseDate = (dateString) => {
  if (!dateString) return ""
  const date = new Date(dateString)
  return date.getFullYear()
}

// Text truncation is now handled by CSS -webkit-line-clamp

// Genre mapping (TMDB genre IDs)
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

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()
  const { addToMyList, removeFromMyList, isInMyList } = useMyList()
  const [isHovered, setIsHovered] = useState(false)
  const [imageError, setImageError] = useState(false)
  const isFavorite = isInMyList(movie.id)

  const hasPoster = movie.poster_path && !imageError
  const posterPath = hasPoster
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : null

  // Support both movies (release_date) and TV shows (first_air_date)
  const releaseYear = formatReleaseDate(movie.release_date || movie.first_air_date)
  // Support both movies (title) and TV shows (name)
  const title = movie.title || movie.name
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"
  const popularity = movie.popularity ? Math.round(movie.popularity) : "N/A"
  const overview = movie.overview || ""
  
  // Get genre names from genre_ids
  const genres = movie.genre_ids 
    ? movie.genre_ids.slice(0, 3).map(id => genreMap[id]).filter(Boolean)
    : []

  const handleImageError = (e) => {
    setImageError(true)
    e.target.style.display = 'none'
  }

  const handleHeartClick = (e) => {
    e.stopPropagation()
    if (isFavorite) {
      removeFromMyList(movie.id)
    } else {
      addToMyList(movie)
    }
  }

  const handlePlayClick = (e) => {
    e.stopPropagation()
    // TODO: Implement play functionality
    console.log("Play clicked for:", title)
  }

  const handleMoreInfoClick = (e) => {
    e.stopPropagation()
    // Determine media type: if it has 'title' it's a movie, if it has 'name' it's a TV show
    // Also check media_type field from search results
    // Skip if it's a person type
    const mediaType = movie.media_type || (movie.title ? 'movie' : 'tv')
    
    // Only navigate if it's a valid media type (movie or tv)
    if (mediaType === 'movie' || mediaType === 'tv') {
      navigate(`/${mediaType}/${movie.id}`)
    } else {
      console.warn('Cannot navigate to detail page for media type:', mediaType)
    }
  }

  return (
    <div 
      className="movie-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {hasPoster ? (
        <>
          <img
            src={posterPath}
            alt={title}
            className="movie-poster"
            loading="lazy"
            onError={handleImageError}
          />
          {imageError && (
            <div className="movie-poster movie-poster-placeholder">
              <div className="placeholder-text-container">
                <span className="placeholder-text-main">NO IMAGE</span>
                <span className="placeholder-text-sub">AVAILABLE</span>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="movie-poster movie-poster-placeholder">
          <div className="placeholder-text-container">
            <span className="placeholder-text-main">NO IMAGE</span>
            <span className="placeholder-text-sub">AVAILABLE</span>
          </div>
        </div>
      )}
      {isHovered ? (
        <>
          <div className="movie-overlay"></div>
          <div className="movie-details">
            <button 
              className={`heart-button ${isFavorite ? 'favorite' : ''}`}
              onClick={handleHeartClick}
              aria-label={isFavorite ? 'Remove from My List' : 'Add to My List'}
            >
              <FontAwesomeIcon 
                icon={isFavorite ? faHeartSolid : faHeartRegular} 
              />
            </button>
            <h3 className="movie-title-detail">{title}</h3>
            <div className="movie-meta">
              {releaseYear && <span className="meta-item">{releaseYear}</span>}
              <span className="meta-item">⭐{rating}</span>
              <span className="meta-item">🔥{popularity}</span>
            </div>
            {genres.length > 0 && (
              <div className="movie-genres">
                {genres.map((genre, index) => (
                  <Badge key={index} bg="secondary" pill className="genre-badge">
                    {genre}
                  </Badge>
                ))}
              </div>
            )}
            <p className="movie-summary">
              {overview || "Description not available"}
            </p>
            <div className="movie-actions">
              <button className="play-button" onClick={handlePlayClick}>
                <FontAwesomeIcon icon={faPlay} />
                <span>Play</span>
              </button>
              <button className="info-button" onClick={handleMoreInfoClick}>
                <FontAwesomeIcon icon={faInfoCircle} />
                <span>More Info</span>
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {isFavorite && (
            <button 
              className={`heart-button ${isFavorite ? 'favorite' : ''}`}
              onClick={handleHeartClick}
              aria-label={isFavorite ? 'Remove from My List' : 'Add to My List'}
            >
              <FontAwesomeIcon 
                icon={isFavorite ? faHeartSolid : faHeartRegular} 
              />
            </button>
          )}
          <div className="movie-info">
            <h3 className="movie-title">{title}</h3>
            {releaseYear && <p className="movie-date">{releaseYear}</p>}
          </div>
        </>
      )}
    </div>
  )
}

export default MovieCard

