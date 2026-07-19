import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

const Navbaar = () => {
  const navigate=useNavigate()

  const handleLogout = async () => {
  
    const res = await fetch("http://localhost:5000/api/user/logout", {
      method: "POST",
      credentials: "include", // Cookie bhejne ke liye
    });

    const data = await res.json();
    console.log(data)

    if (data.success) {
      alert(data.message);

      // LocalStorage me kuch save hai to hata do
      localStorage.removeItem("user");

      // Login page par bhej do
      navigate("/login")
    }}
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
   <button onClick={handleLogout}>LogOut</button>

    </div>
  </div>
</nav>
    </>
  )
}

export default Navbaar