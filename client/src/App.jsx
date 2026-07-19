import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreateBook from './components/CreateBook'
import Navbaar from './components/Navbaar'
import EditBook from './components/EditBook'
import Footer from './components/Footer'
import SignUpPage from './pages/SignUpPage'
import LoginPage from './pages/LoginPage'

const App = () => {
  return (
    <BrowserRouter>
    <Navbaar/>
    <Routes>
      <Route path='/signUp' element={<SignUpPage/>}/>
      <Route path='/login' element={<LoginPage/>}/>
      <Route path="/" element={<HomePage/>} />
      <Route path="/add-book" element={<CreateBook/>} />
      <Route path="/edit-book/:id" element={<EditBook/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App