import React from 'react'
import { Settings } from 'lucide-react';

const Header = () => {
  return (
    <>
     <header className='flex sticky border-b-2 justify-between mt-4 p-3'>
       <h1 className="text-4xl text-black font-extrabold ml-3 ">eventify</h1>
       <div className='flex items-center mr-5 gap-4'>
       <button className="bg-blue-800 text-white px-6 py-2 hover:bg-opacity-80 rounded-xl" >+   Nouvelles Evenements </button>
       <Settings   size={20} strokeWidth={1.5} />
       </div>
         
     </header>
     
    
    </>
  )
}

export default Header