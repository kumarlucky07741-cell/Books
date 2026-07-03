import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreateBook from './components/CreateBook'
import Navbaar from './components/Navbaar'

const App = () => {
  return (
    <BrowserRouter>
    <Navbaar/>
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/add-book" element={<CreateBook/>} />

    </Routes>
    </BrowserRouter>
  )
}

export default App