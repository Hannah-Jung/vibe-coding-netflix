import { useState, useEffect } from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import MovieCard from './MovieCard'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
    slidesToSlide: 1,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 5,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 480 },
    items: 3,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 480, min: 0 },
    items: 2,
    slidesToSlide: 1,
  },
}

const MovieSection = ({ title, apiEndpoint }) => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const apiUrl = `${apiEndpoint}?api_key=${API_KEY}&language=en-US&page=1`
        const response = await fetch(apiUrl)

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        setMovies(data.results || [])
        setLoading(false)
      } catch (error) {
        console.error(`Error fetching movies for ${title}:`, error)
        setError(error.message)
        setLoading(false)
      }
    }

    fetchMovies()
  }, [apiEndpoint, title])

  if (loading) {
    return (
      <section className="hero-section">
        <h2 className="section-title">{title}</h2>
        <div className="movies-container">
          <div className="loading">Loading movies...</div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="hero-section">
        <h2 className="section-title">{title}</h2>
        <div className="movies-container">
          <div className="error">
            An error occurred while loading movies.<br />
            Please try again later.
          </div>
        </div>
      </section>
    )
  }

  if (movies.length === 0) {
    return (
      <section className="hero-section">
        <h2 className="section-title">{title}</h2>
        <div className="movies-container">
          <div className="error">No movies available.</div>
        </div>
      </section>
    )
  }

  return (
    <section className="hero-section">
      <h2 className="section-title">{title}</h2>
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={4000}
        keyBoardControl={true}
        customTransition="transform 600ms ease-in-out"
        transitionDuration={600}
        containerClass="carousel-container"
        itemClass="carousel-item"
      >
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
      </Carousel>
    </section>
  )
}

export default MovieSection

