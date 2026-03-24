import React from 'react'
import { Outlet } from 'react-router-dom'
import ScrollToTop from '../components/ScrollToTop/ScrollToTop'
import NavBar from '../components/NavBar/NavBar'
import Footer from '../components/Footer/Footer'

const LayOut = () => {
  return (
    <>
      <ScrollToTop />
      <NavBar />
      <Outlet />
      <Footer />
    </>
  )
}

export default LayOut
