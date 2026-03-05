import { useEffect } from "react"
import Card from "../components/Card"
import usefetchhook from "../hooks/usefetchhook"
const MovieList = ({api,title}) => {

  const{data:movies}=usefetchhook(api)

  useEffect(()=>{
    document.title=`${title}/cinebite`
  })
  
 
  return (
    <main>
      <section className="max-w-7xl max-auto py-7">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
           
            {
              movies.map((movie) => (
                <Card key={movie.id} movie={movie}/>
              ))
            }
        </div>
      </section>
    </main>
   
  )
}

export default MovieList