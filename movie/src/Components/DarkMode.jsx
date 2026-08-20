import { useState } from "react";

export default function DarkMode() {
    const html = document.querySelector('html');
    const btn = document.getElementById('toggleBtn');
    const [mode, setMode] = useState("Light Mode")
    function toggleMode(){
        html.classList.toggle("dark")
        setMode(html.classList.contains("dark") ?
          "Light Mode" : "Dark Mode")
    }
  return (
    <button
    className='cursor-pointer
    border dark:text-white 
    dark:bg-gray-900 rounded-3xl
    px-3 py-1 duration-300
    hover:dark:bg-gray-800
    bg-gray-100 hover:bg-gray-200'
    onClick={toggleMode} id='toggleBtn'>{mode}</button>
  )
}
