
import React, { useEffect, useState } from 'react'
import SearchBar from '../Components/SearchBar'
import Brand from '../Components/Brand'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div>
      <div className="flex items-center gap-2">
        <Brand/> 
        <p>
          is my react project where users can search for movies details.
        </p>
      </ div>
      <button className='border
      px-2 rounded-xl cursor-pointer
      hover:font-semibold duration-300'
      onClick={() => navigate("hunt")}>Click here to start movie hunting</button>
      <p>Search any trending or latest movies.</p>
      <p className='
      opacity-20 text-center'>Please note that MovieHunter can sometime make mistakes.</p>
    </div>
  )
}
