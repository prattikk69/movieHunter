import { Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function SearchBar({ value, onChange }) {
  const dynamicPlaceHolder = ["Titanc", "The Notebook",
                              "Back to the Future", "Prediator",
                              "Amazing Spiderman", "Gallactus",
                              "The Godfather", "IT", "Inception",
                              "The Lion King"
                            ]
  const [placeholder, setPlaceholder] = useState(dynamicPlaceHolder[0])
  let maxCount = dynamicPlaceHolder.length - 1
  let count = 0
  function changePlaceHolder(){
    count = Math.floor((Math.random() * maxCount) + 1)
    if(count > maxCount) count = 0
    setPlaceholder(dynamicPlaceHolder[count])
  }
  useEffect(()=>{
    const interval = setInterval(changePlaceHolder, 3000)
    return () => {
      clearInterval(interval)
    }
  },[])
  return (
    <div className="search-container
    border items-center px-5 h-10
    flex rounded-xs my-2 justify-between">
      <Search size={32}/>
      <input
        type="text" 
        placeholder = {"Search movies ' " + placeholder + " '"}
        className='px-5 py-2 h-full
        rounded-xs outline-none w-full'
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span>↵</span>
    </div>
  );
}
