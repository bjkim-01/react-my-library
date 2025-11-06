import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Navbar from './component/Navbar'
import MainPage from './page/MainPage'
import 'bootstrap/dist/css/bootstrap.min.css';
import MyBookPage from './page/MyBookPage'
import Login from './page/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<MainPage />}/>
        <Route path='/my-book' element={<MyBookPage />}/>
        <Route path='/login' element={<Login />}/>
      </Routes>
    </div>
  )
}

export default App
