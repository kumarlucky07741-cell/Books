import React from 'react'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row">

          <div className="col-md-6">
            <h4>📚 BookHub</h4>
            <p>Discover and manage your favorite books.</p>
          </div>

          <div className="col-md-6 text-md-end">
            <Link to="/" className="text-light text-decoration-none me-3">
              Home
            </Link>
<Link to="/add-book" className="text-light text-decoration-none">
              Add Book
            </Link>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} BookHub. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer