import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  const activeclass =
    "block py-2 px-3 text-white rounded md:bg-transparent md:text-blue-500 md:p-0"

  const inActiveclass =
    "block py-2 px-3 text-white rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-blue-400 md:p-0"

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const query = e.target.search.value
    e.target.reset()

    navigate(`/search?q=${query}`)
    setMenuOpen(false)
  }

  return (
    <header>
      <nav className="bg-gray-900 border-gray-700">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">

          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-7"
              alt="Logo"
            />
            <span className="text-xl text-white font-semibold">
              Cinebite
            </span>
          </NavLink>

          {/* Right section */}
          <div className="flex items-center md:order-2">

            {/* Desktop Search */}
            <form onSubmit={handleSubmit} className="hidden md:block">
              <input
                type="text"
                name="search"
                placeholder="Search movies..."
                className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </form>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-white rounded md:hidden ml-3 hover:bg-gray-700"
            >
              ☰
            </button>

          </div>

          {/* Navigation */}
          <div
            className={`${menuOpen ? "block" : "hidden"} w-full md:flex md:w-auto md:order-1`}
          >

            {/* Mobile Search */}
            <form
              onSubmit={handleSubmit}
              className="mt-3 md:hidden px-4"
            >
              <input
                type="text"
                name="search"
                placeholder="Search movies..."
                className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2"
              />
            </form>

            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-700 rounded-lg bg-gray-800 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-transparent">

              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? activeclass : inActiveclass
                  }
                  end
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/movie/popular"
                  className={({ isActive }) =>
                    isActive ? activeclass : inActiveclass
                  }
                >
                  Popular
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/movie/top"
                  className={({ isActive }) =>
                    isActive ? activeclass : inActiveclass
                  }
                >
                  Top
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/movie/upcoming"
                  className={({ isActive }) =>
                    isActive ? activeclass : inActiveclass
                  }
                >
                  Upcoming
                </NavLink>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header