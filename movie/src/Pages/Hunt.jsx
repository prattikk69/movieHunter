
import React, { useEffect, useState } from 'react'
import SearchBar from '../Components/SearchBar'

export default function Hunt() {
    const [query, setQuery] = useState("")
    const [movie, setMovie] = useState("")
    const url = `https://www.omdbapi.com/?apikey=e760dcb7&t=${encodeURIComponent(query)}`;

    async function huntMovie() {
        if(!query) return;
        try {
            const result = await fetch(url)
            if(!result.ok){
                throw new Error("Cannot find the movie")
            }
            const data = await result.json()
            setMovie(data)
        } catch (error) {
            console.error(error + "Error occured.");
            
        }
    }
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === "Enter") {
                huntMovie()
            }
        }

        document.addEventListener("keydown", handleKeyDown)

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
        }
}, [query])
  return (
    <>
        <p
        className='font-semibold
        text-3xl'>Start hunting</p>
        <p>Type and hit enter.</p>
        <SearchBar value={query} onChange={setQuery}/>
        <div className="searchResult">
            {movie && 
            <div className='border rounded-xs
            p-2'>
                <div className="header flex
                gap-4">
                    <img src={movie.Poster}/>
                    <div className="details">
                        <div className='
                        font-semibold
                        text-3xl underline'>{movie.Title}</div>
                        <div className="micros flex gap-2">
                            <span className="border px-2">
                            {movie.Rated}
                            </span>
                            <span>- {movie.Released}</span>
                            <span>- {movie.Genre}</span>
                            <span>- {movie.Runtime}</span>
                        </div>
                        <div className="overview">
                            <p className='my-2 font-semibold
                            '>Overview</p>
                            <p>{movie.Plot} </p>
                            <p className='my-2 font-semibold
                            '>Actors</p>
                            <p>{movie.Actors} </p>
                            <p className='my-2 font-semibold
                            '>Director</p>
                            <p>{movie.Director} </p>
                            <p className='my-2 font-semibold
                            '>Rating</p>
                            <p>IMDB: {movie.imdbRating} </p>
                        </div>
                    </div>
                </div>
            </div>}
        </div>
    </>
  )
}
