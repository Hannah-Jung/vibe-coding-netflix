import HeroBanner from './HeroBanner'
import MovieSection from './MovieSection'

const HomePage = () => {
  return (
    <>
      <HeroBanner />
      <MovieSection 
        title="Popular Movies" 
        apiEndpoint="https://api.themoviedb.org/3/movie/popular"
      />
      <MovieSection 
        title="Popular TV Shows" 
        apiEndpoint="https://api.themoviedb.org/3/tv/popular"
      />
    </>
  )
}

export default HomePage

