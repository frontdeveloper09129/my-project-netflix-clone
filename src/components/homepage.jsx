import { useState } from 'react';
import './homepage.css';
import { HeaderMovie } from './header-movie';
import { NewMovieList } from '../data/movie-list';



export function Homepage() {
  const [rightclick, setRightclick] = useState(0);
  //const imgWidth = 210; // image width + margin
  // const visibleCount = 3; // how many items are visible
  // const maxShift = -(NewMovieList.length - visibleCount) * imgWidth; // 6 -3 = 3, 3 * 230 = 630 so the value of maxShift is 630

  const handlePrev = () => {
    setRightclick(prev => Math.min(prev + 200, 0)); // 
  }

  const handleNext = () => {
    setRightclick(prev => Math.max(prev - 200, -630)); // don't go past max shift
  }

  return (
    <div className="movie">
      <HeaderMovie />
      <div className="new-realse">
        <div className="vid-header">
          <div className="h2">
            <h2>New Release</h2>
          </div>
          <div className="arrow-btn">
            <button onClick={handlePrev}>◀</button>
            <button onClick={handleNext}>▶</button>
          </div>
        </div>
        <div className="main-container">
          <div className="vid-track"
            style={{
              display: "flex",
              transform: `translateX(${rightclick}px)`,
              transition: "transform 0.5s ease"
            }}
          >
            {NewMovieList.map((movie) => (
              <div key={movie.id} className='vid-container'>
                <img src={movie.img} alt={movie.title} width="200px" height="240px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}