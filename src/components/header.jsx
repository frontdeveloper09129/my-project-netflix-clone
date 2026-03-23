import { useState } from 'react'
import './header.css'
import { Homepage } from './homePage'
import { PopularMovie } from '../data/movie-list'
import { Input } from './input'
export function Header() {
    
    const [color, setcolor] = useState(false)

    const handClickCOlor = () => {
        setcolor(!color)
    }
    return (
        <div>
            <div className={`main-page ${color === true ? "color" : ""}`}>
                <div className="menu">
                    <div className="menu-icon">
                        <img src="https://pngimg.com/d/netflix_PNG22.png" alt="" width={"50px"} height={"40px"} />
                        <h2>Netflix</h2>
                    </div>
                    <div className="menu-list">
                        <h2>MENU</h2>

                        <div className="menu-container">
                            <div className="list">
                                <ul>
                                    <li><i className="fa-solid fa-house"></i>Home</li>
                                    <li><i className="fa-regular fa-heart"></i>Wacth List</li>
                                    <li><i className="fa-regular fa-clock"></i>Coming Soon</li>
                                </ul>
                            </div>


                            <div className="list">
                                <h2>Social</h2>
                                <ul>
                                    <li><i className="fa-solid fa-circle-user"></i>Friends</li>
                                    <li><i className="fa-regular fa-star"></i>Parties</li>
                                    <li><i className="fa-brands fa-medium"></i>Media</li>
                                </ul>
                            </div>

                            <div className="list">
                                <h2>General</h2>
                                <ul>
                                    <li></li>
                                    <li><i className="fa-solid fa-arrow-left"></i>Log out</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="main-content">
                    <div className="header">
                        <div className="header-left">
                            <div className="nav-bar">
                                <nav>
                                    <ul>
                                        <li>TV Show</li>
                                        <li>Movies</li>
                                        <li>Anime</li>
                                        <li>Kdrama</li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="search-bar">
                                {/*input here */}
                               <Input />
                            </div>
                        </div>
                        <div className="header-right">
                            <div className="mode-container">
                                <p onClick={handClickCOlor}><i className="fa-solid fa-moon"></i>Night</p>
                            </div>
                            <div className="notif-container">
                                <i className="fa-solid fa-bell"></i>
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWP-qItQkxZ62NuP16eTdcafyB5u0FGvPK6Q&s" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="main-container-movie">
                    <div className="movie-container">
                        <Homepage />
                    </div>
                    <div className="popular-movie">
                        <h2>Popular Movie</h2>
                        {PopularMovie.map((movie) => (
                            <div key={movie.id} className="container-popular-movie">
                                <img src={movie.img} alt="" height={"150px"} />
                                <div className="definition">
                                    <h1>{movie.title}</h1>
                                    <p>{movie.p}</p>

                                    {/*ratings */}
                                    <div className="rating">
                                        <button>{movie.imdb}</button>
                                        <p>{movie.rate}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className={`viewbtn ${color === true ? "colorbtn" : ""}`}>View More<i className="fa-solid fa-arrow-right"></i></button>
                    </div>
                </div>
            </div>
        </div>
    )
}