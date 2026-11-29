import React from 'react'
import Navbar from './Navbar.jsx'
import { Outlet } from 'react-router-dom'
const Just = ({c}) => {
  return (
    <div>
      <Navbar />
      <Outlet/>
    </div>
  )
}

export default Just
