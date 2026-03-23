import './header-movie.css'
export const HeaderMovie = () => {
    const headerMovieList = [
        {
            id: 1,
            img: "https://cdn.dribbble.com/userupload/9166526/file/original-47f10e55c25f315c4a917ca9e35548aa.png?resize=400x0"
        },

        {
            id: 2,
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlvybO2dtG7n2XMilQ4Rlla-LrraoBeo8qcA&s"
        },
        {
            id: 3,
            img: "https://i.pinimg.com/originals/ef/93/36/ef933636aeb7dbcc75b5df74d68ef032.jpg"
        },

        {
            id: 4,
            img: "https://static.wixstatic.com/media/bddd1c_eee8823b9628427b9b36090c3d0dc738~mv2.jpg/v1/fill/w_568,h_320,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/bddd1c_eee8823b9628427b9b36090c3d0dc738~mv2.jpg"
        }
    ]

    return (
        <div className="center-movie">
            <div className='main-container-header'>
                {headerMovieList.map((movie, index) => (
                    <div key={index} className="movie-image">
                        <img src={movie.img} alt="" width={"600px"} />
                    </div>
                ))}
                <button>.</button>
            </div>
        </div>
    )
}