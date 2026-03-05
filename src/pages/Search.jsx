import { useSearchParams } from "react-router"
import Card from "../components/Card"
import usefetchhook from "../hooks/usefetchhook"
import { useEffect } from "react"

const Search = ({api}) => {
  const [searchparams] = useSearchParams()

const query=searchparams.get("q")

 const{data:movies}=usefetchhook(api,query)

 useEffect(()=>{
  document.title=`${query}/cinebite`
 })

  return (
   <main>
  <section>
    <p>
      {movies.length===0 ? `no results found for ${query}` :`results for your search ${query}`}
    </p>
    
  </section>
      <section className="max-w-7xl max-auto py-7">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {
            movies.map((movie)=>(
              <Card key={movie.id} movie={movie} />
            ))
          }

        </div>
      </section>
    </main>
  )
}

export default Search