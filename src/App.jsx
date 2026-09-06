import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import Login from './components/Login'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import ScrollToTop from './components/ScrollToTop'

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
console.log("backendUrl",backendUrl)

export const currency = '$';

const App = () => {

  const [token, setToken ] = useState(localStorage.getItem('token')? localStorage.getItem('token'): "");

  useEffect(()=>{
    localStorage.setItem('token', token)
  },[token])

  return (
    <div className='bg-gray-50 min-h-screen'>
      <ScrollToTop/>
      <ToastContainer />

      { token === ""
      ? <Login setToken={setToken} />
      :
      <>
        <Navbar setToken={setToken} />
        
       <div className="flex h-[calc(100vh-73px)] max-sm:flex-col">
    <Sidebar />

    <main className="flex-1 overflow-y-auto bg-gray-100 sm:p-8 p-4" >
        <Routes>
            <Route path="/add" element={<Add token={token} />} />
            <Route path="/list" element={<List token={token} />} />
            <Route path="/orders" element={<Orders token={token} />} />
        </Routes>
    </main>
</div>
      </>
      }
    </div>
  )
}

export default App