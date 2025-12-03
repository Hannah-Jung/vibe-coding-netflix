import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'
import { faPlay, faArrowLeft, faHeart as faHeartSolid, faVideo, faVideoSlash, faTimes } from '@fortawesome/free-solid-svg-icons'
import { Badge } from 'react-bootstrap'
import { useMyList } from '../context/MyListContext'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"
const IMAGE_BASE_URL_ORIGINAL = "https://image.tmdb.org/t/p/original"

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

const formatCurrency = (amount) => {
  if (!amount || amount === 0) return "N/A"
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

const formatDate = (dateString) => {
  if (!dateString) return "N/A"
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const formatRuntime = (minutes) => {
  if (!minutes) return "N/A"
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) {
    return `${hours}h ${mins}m`
  }
  return `${mins}m`
}

const MovieDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const movieId = id ? parseInt(id) : null
  const mediaType = location.pathname.startsWith('/movie/') ? 'movie' : 'tv'
  const [movie, setMovie] = useState(null)
  const [credits, setCredits] = useState(null)
  const [videos, setVideos] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isTrailerModalOpen, setIsTrailerModalOpen] = useState(false)
  const { addToMyList, removeFromMyList, isInMyList } = useMyList()

  useEffect(() => {
    const fetchMovieDetails = async () => {
      // Reset state when id changes
      setMovie(null)
      setCredits(null)
      setVideos(null)
      
      if (!id) {
        setError('Invalid movie ID')
        setLoading(false)
        return
      }

      const parsedId = parseInt(id)
      if (isNaN(parsedId)) {
        setError('Invalid movie ID')
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

      try {
        // Determine API endpoint based on media type from pathname
        const isTV = location.pathname.startsWith('/tv/')
        const detailUrl = `https://api.themoviedb.org/3/${isTV ? 'tv' : 'movie'}/${parsedId}?api_key=${API_KEY}&language=en-US`
        const creditsUrl = `https://api.themoviedb.org/3/${isTV ? 'tv' : 'movie'}/${parsedId}/credits?api_key=${API_KEY}&language=en-US`
        const videosUrl = `https://api.themoviedb.org/3/${isTV ? 'tv' : 'movie'}/${parsedId}/videos?api_key=${API_KEY}&language=en-US`

        const [detailResponse, creditsResponse, videosResponse] = await Promise.all([
          fetch(detailUrl),
          fetch(creditsUrl),
          fetch(videosUrl)
        ])

        if (!detailResponse.ok) {
          throw new Error(`HTTP error! status: ${detailResponse.status}`)
        }

        const detailData = await detailResponse.json()
        const creditsData = await creditsResponse.json()
        const videosData = await videosResponse.json()

        setMovie(detailData)
        setCredits(creditsData)
        setVideos(videosData)
        setLoading(false)

        // Scroll to top
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        })
      } catch (error) {
        console.error('Error fetching details:', error)
        setError(error.message)
        setLoading(false)
      }
    }

    fetchMovieDetails()
  }, [id, location.pathname, navigate])

  // Check if trailer exists
  const hasTrailer = videos?.results?.some(video => 
    video.type === 'Trailer' && video.site === 'YouTube'
  ) || false

  // Get the first trailer
  const trailer = videos?.results?.find(video => 
    video.type === 'Trailer' && video.site === 'YouTube'
  )

  const handleWatchTrailer = () => {
    if (!hasTrailer || !trailer) return
    setIsTrailerModalOpen(true)
  }

  const handleCloseTrailerModal = () => {
    setIsTrailerModalOpen(false)
  }

  const handleAddToMyList = () => {
    if (movie) {
      if (isInMyList(movie.id)) {
        removeFromMyList(movie.id)
      } else {
        addToMyList(movie)
      }
    }
  }

  if (loading) {
    return (
      <div className="movie-detail-container">
        <button className="back-detail-button" onClick={() => navigate(-1)}>
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back</span>
        </button>
        <div className="loading">Loading movie details...</div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="movie-detail-container">
        <button className="back-detail-button" onClick={() => navigate(-1)}>
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back</span>
        </button>
        <div className="error">
          An error occurred while loading movie details.<br />
          Please try again later.
        </div>
      </div>
    )
  }

  const isTV = mediaType === 'tv'
  
  const posterPath = movie.poster_path
    ? `${IMAGE_BASE_URL_ORIGINAL}${movie.poster_path}`
    : null

  // Support both movies (release_date) and TV shows (first_air_date)
  const releaseDateString = isTV ? movie.first_air_date : movie.release_date
  const releaseYear = releaseDateString
    ? new Date(releaseDateString).getFullYear()
    : ""

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"
  const popularity = movie.popularity ? Math.round(movie.popularity) : "N/A"
  
  // Runtime: movies have runtime (minutes), TV shows have episode_run_time (array of minutes)
  const runtime = isTV 
    ? (movie.episode_run_time && movie.episode_run_time.length > 0 
        ? formatRuntime(movie.episode_run_time[0]) 
        : "N/A")
    : formatRuntime(movie.runtime)
  
  // Budget and Revenue: only for movies
  const budget = isTV ? "N/A" : formatCurrency(movie.budget)
  const revenue = isTV ? "N/A" : formatCurrency(movie.revenue)
  const releaseDate = formatDate(releaseDateString)
  const overview = movie.overview || "Description not available"

  // Director: movies have Director in crew, TV shows have created_by
  const director = isTV
    ? (movie.created_by && movie.created_by.length > 0 
        ? movie.created_by.map(creator => creator.name).join(", ")
        : "N/A")
    : (() => {
        const directorPerson = credits?.crew?.find(person => person.job === 'Director')
        return directorPerson?.name || "N/A"
      })()

  // Get genres
  const genres = movie.genres?.map(g => g.name) || []

  const isFavorite = isInMyList(movie.id)

  return (
    <div className="movie-detail-container">
      <button className="back-detail-button" onClick={() => navigate(-1)}>
        <FontAwesomeIcon icon={faArrowLeft} />
        <span>Back</span>
      </button>
      <div className="movie-detail-content">
        <div className="movie-detail-poster-section">
          {posterPath ? (
            <img
              src={posterPath}
              alt={movie.title || movie.name}
              className="movie-detail-poster"
            />
          ) : (
            <div className="movie-detail-poster movie-detail-poster-placeholder">
              <div className="placeholder-text-container">
                <span className="placeholder-text-main">NO IMAGE</span>
                <span className="placeholder-text-sub">AVAILABLE</span>
              </div>
            </div>
          )}
          <div className="movie-detail-actions">
            <button 
              className={`detail-heart-button ${isFavorite ? 'favorite' : ''}`}
              onClick={handleAddToMyList}
              aria-label={isFavorite ? 'Remove from My List' : 'Add to My List'}
            >
              <FontAwesomeIcon 
                icon={isFavorite ? faHeartSolid : faHeartRegular} 
              />
            </button>
            <button 
              className={`watch-trailer-button ${!hasTrailer ? 'inactive' : ''}`}
              onClick={handleWatchTrailer}
              disabled={!hasTrailer}
            >
              <FontAwesomeIcon icon={hasTrailer ? faVideo : faVideoSlash} />
              <span>{hasTrailer ? 'Watch Trailer' : 'No Trailer Available'}</span>
            </button>
          </div>
        </div>
        <div className="movie-detail-info-section">
          <h1 className="movie-detail-title">{movie.title || movie.name}</h1>
          
          <div className="movie-detail-meta">
            {releaseYear && <span className="detail-meta-item">{releaseYear}</span>}
            <span className="detail-meta-item">⭐{rating}</span>
            <span className="detail-meta-item">🔥{popularity}</span>
            {runtime !== "N/A" && <span className="detail-meta-item">{runtime}</span>}
          </div>

          {genres.length > 0 && (
            <div className="movie-detail-genres">
              {genres.map((genre, index) => (
                <Badge key={index} bg="secondary" pill className="detail-genre-badge">
                  {genre}
                </Badge>
              ))}
            </div>
          )}

          <div className="movie-detail-overview">
            <h3>Overview</h3>
            <p>{overview}</p>
          </div>

          <div className="movie-detail-details">
            {!isTV && (
              <>
                <div className="detail-row">
                  <span className="detail-label">Budget:</span>
                  <span className="detail-value">{budget}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Revenue:</span>
                  <span className="detail-value">{revenue}</span>
                </div>
              </>
            )}
            <div className="detail-row">
              <span className="detail-label">{isTV ? "First Air Date:" : "Release Date:"}</span>
              <span className="detail-value">{releaseDate}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">{isTV ? "Created By:" : "Director:"}</span>
              <span className="detail-value">{director}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Trailer Modal */}
      {isTrailerModalOpen && trailer && (
        <div className="trailer-modal-overlay" onClick={handleCloseTrailerModal}>
          <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="trailer-modal-close" onClick={handleCloseTrailerModal}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <div className="trailer-modal-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title="Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetail

