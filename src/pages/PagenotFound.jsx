import { useEffect } from "react"
import { Link } from "react-router"


const PagenotFound = () => {

useEffect(()=>{
  document.title="page not found"
})

  return (
    <main>
      <section className="max-w-7xl mx-auto py-7">
        <div className="flex flex-col items-center justify-center">

          <img
            src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
            alt="Page Not Found"
            className="w-96"
          />

          <h1 className="text-3xl font-bold mt-6">404 - Page Not Found</h1>
          <p className="text-gray-500 mt-2">
            The page you are looking for does not exist.
          </p>

        </div>
        <Link to="/"className="block w-fit mx-auto mt-5 px-4 py-2 bg-blue-600 text-white rounded">
          Get back to home 
        </Link>
      </section>
    </main>
  )
}

export default PagenotFound