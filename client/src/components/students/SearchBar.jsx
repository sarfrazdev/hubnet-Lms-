import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const SearchBar = ({data}) => {
 
  const navigate =useNavigate()
  const [input, setInput]=useState(data ? data : "")
  const onSearchHandeler=(e)=>{
    e.preventDefault()
    navigate('/course-list/'+ input)
  }

  return (
   <form onSubmit={onSearchHandeler} className='max-w-xl w-full md:h-12 h-12 flex items-center bg-white border border-gray-500/20 rouunded
   '>
    <img src={assets.search_icon} alt="search_icon " className='md:w-auto w-10 px-3 ' />
    <input  onChange={e=> setInput(e.target.value)} value={input} 
    type="text" placeholder='Search for courses ' className='w-full outline-none text-gray-500/80' />
    <button type="submit" className='bg-blue-600 rounded text-white w-full sm:w-auto md:px-10 px-4 py-3 md:py-3'>Search</button>
   </form>
  )
}

export default SearchBar