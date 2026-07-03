import React from 'react'
import { Link } from 'react-router-dom'

const Navbaar = () => {
  return (
    <>
    <nav className="navbar  navbar-expand-lg bg-dark">
  <div className="container-fluid">
    <Link className="navbar-brand text-light" to="/">📚 BookHub</Link>
 <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
        <li className="nav-item">
          <Link className="nav-link text-light active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="/add-book">Add Book</Link>
        </li>
       </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" name='search' type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-light" type="submit">Search</button>
      </form>
   
    <Link className="nav-link text-light m-2 fw-bold" to="/add-book">Logout</Link>

    </div>
  </div>
</nav>
    </>
  )
}

export default Navbaar