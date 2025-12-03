import MovieSection from './MovieSection'

const TVShowList = () => {
  return (
    <>
      <MovieSection 
        title="Popular TV Shows" 
        apiEndpoint="https://api.themoviedb.org/3/tv/popular"
      />
      <MovieSection 
        title="Top Rated TV Shows" 
        apiEndpoint="https://api.themoviedb.org/3/tv/top_rated"
      />
      <MovieSection 
        title="On The Air" 
        apiEndpoint="https://api.themoviedb.org/3/tv/on_the_air"
      />
      <MovieSection 
        title="Airing Today" 
        apiEndpoint="https://api.themoviedb.org/3/tv/airing_today"
      />
    </>
  )
}

export default TVShowList

