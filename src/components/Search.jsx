import React from 'react'
import "./Search.css"

const Search = ({searchTerm, setSearchTerm}) => {
    return(
        <div className='search'>
            <svg className='search-icon' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text"
            placeholder='Search Products'
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            />
        </div>
    )
}

export default Search