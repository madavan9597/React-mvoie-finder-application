import { Link } from "react-router-dom"
import alter from "../assets/alter.jpg"

const Card = ({movie}) => {

  const{id,original_title,overview,poster_path}=movie

  return (
  <Link to={`/movie/${id}`}>
    <div>
        <div class="bg-gray-800 text-white block max-w-sm mx-auto border border-default rounded-lg shadow-xs">
          
              <img className="rounded-t-base"  src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : alter} alt={alter}/>
       
            <div class="p-6 text-center">
             
               <h1>{original_title}</h1>
                
              
                <h5 class="mt-3 mb-6 text-2xl font-semibold tracking-tight text-heading line-clamp-2">{overview}</h5>
             
            </div>
          </div>

    </div>
  </Link>
  )
}

export default Card