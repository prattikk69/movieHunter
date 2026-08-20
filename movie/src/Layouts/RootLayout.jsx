
import React from 'react'
import Nav from '../Components/Nav'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'

export default function RootLayout() {
  return (
    <>
      <Nav/>
      <div className="py-10
      px-10 md:px-20
      dark:bg-[#061a40e4] dark:text-white
      min-h-[90vh]">
      <Outlet/>
      </div>
      <Footer/>
    </>
  )
}
