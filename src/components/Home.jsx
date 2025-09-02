import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      <div>
        <nav className="navbar navbar-light bg-light">
          <div className="container-fluid">
            <Link to="/" className='nav_bar'>TAGCS</Link>
            
            <Link to="/">
              <button className="btn btn-outline-primary " type="submit">
                LogOut
              </button>
            </Link>
          </div>
        </nav>
      </div>

      <div className='home'>
        <h1>
          Welcome to the Home Page
        </h1>
      </div>
    </>
  )
}

export default Home