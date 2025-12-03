const LoadingScreen = ({ isHidden }) => {
  return (
    <div className={`loading-screen ${isHidden ? 'hidden' : ''}`}>
      <div className="loading-content">
        <h1 className="logo-text">NETFLIX</h1>
      </div>
    </div>
  )
}

export default LoadingScreen

