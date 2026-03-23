import { useState } from "react"
import './input.css'

export const Input = () => {
    const [inputValue, setinputValue] = useState("")
    const [search, setSearch] = useState(false)

    const handleSubmit = () => {

    }

    const handleChange = () => {

    }

    //show search container
    const searchContainer = () => {
        setSearch(!search)
    }

    return (
        <div>
            <form action="hellw" className='form-input' onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder="Search here..." value={inputValue} onChange={handleChange} onClick={searchContainer} />
                <i className="fa-solid fa-magnifying-glass"></i>
            </form>
            <div className="search-main-container">
                 {search === true &&  <div className="search-containers">
                
            </div>}
            </div>
        </div>

    )
}