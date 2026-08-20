
import React from 'react'
import RootLayout from './Layouts/RootLayout'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import NotFound from '../public/404'
import Hunt from './Pages/Hunt'
import Docs from './Pages/Docs'

export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element = {<RootLayout/>}>
        <Route index element = {<Home/>}/>
        <Route path='hunt' element = {<Hunt/>}/>
        <Route path='docs' element = {<Docs/>}/>
        <Route path='*' element = {<NotFound/>}/>
      </Route>
    )
  )
  return (
    <>
    <RouterProvider router = {router}>
    </RouterProvider>
    </>
  )
}
