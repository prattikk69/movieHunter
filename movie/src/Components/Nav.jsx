
import React from 'react'
import Brand from './Brand'
import { File, Ghost, Home, Video } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import DarkMode from './DarkMode'

export default function Nav() {
  const navLists = [
    {id: 1, lable: "Home", icon: Home, link: "/"},
    {id: 2, lable: "Hunt", icon: Ghost, link: "hunt"},
    {id: 3, lable: "Docs", icon: File, link: "docs"},
  ]
  return (
    <nav
    className='px-20 h-13 flex
    items-center justify-between relative top-0
    w-full shadow-[0_1px_5px_rgba(0,0,0,.4)]
    z-50 bg-white dark:bg-[#061A40]
      dark:text-white'>
      <Brand/>
      <menu
      className='flex gap-8 
      shadow-[0_2px_3px_rgba(0,0,0,.6)]
      rounded-3xl px-5 py-2'>
        {navLists.map(({id, lable, icon: Icon, link}) => {
          return(
            <NavLink key={id} title={lable} to={link}
            className='flex gap-2 text-gray-400'>
              <Icon size={32}/> <span
              className='font-semibold'>{lable}</span>
            </NavLink>
          )
        })}
      </menu>
      <DarkMode/>
    </nav>
  )
}
