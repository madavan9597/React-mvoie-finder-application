import { useEffect, useState } from "react";


const usefetchhook = (api,query="") => {
    const[data,setdata]=useState([])

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OWViNjYxZDllMTZiYzAwZjA2MjYyZjRiY2I4Mjg5MyIsIm5iZiI6MTc3MjI4NjUwMC41MDcsInN1YiI6IjY5YTJmMjI0ZTFiNjE2NDhmYWE3OTZmOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.zfkXVH3rDGHxCM-zy93Vi-0qQed1HFIFJ8KyuWWjx1A'
        }
    };

    useEffect(() => {
        async function fetchmovies() {
            const response = await fetch(`https://api.themoviedb.org/3/${api}?query=${query}`, options)
            const data = await response.json()
            setdata(data.results)

        }
        fetchmovies()
    }, [api,query])
    return {
    data
    }
}

export default usefetchhook