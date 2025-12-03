import { useMyList } from '../context/MyListContext'
import MovieCard from './MovieCard'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'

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
    breakpoint: { max: 1024, min: 464 },
    items: 3,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
    slidesToSlide: 1,
  },
}

const MyList = () => {
  const { myList } = useMyList()

  if (myList.length === 0) {
    return (
      <section className="hero-section">
        <h2 className="section-title">My List</h2>
        <div className="movies-container">
          <div className="error">No favorites yet! Add some movies or shows.</div>
        </div>
      </section>
    )
  }

  return (
    <section className="hero-section">
      <h2 className="section-title">My List</h2>
      <Carousel
        responsive={responsive}
        infinite={myList.length > 5}
        autoPlay={false}
        keyBoardControl={true}
        customTransition="transform 600ms ease-in-out"
        transitionDuration={600}
        containerClass="carousel-container"
        itemClass="carousel-item"
      >
            {myList.map((item) => (
              <MovieCard key={item.id} movie={item} />
            ))}
      </Carousel>
    </section>
  )
}

export default MyList

