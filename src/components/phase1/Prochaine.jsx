import React from 'react'
import { Clock, User } from 'lucide-react';

const Prochaine = ({img,title,date,user}) => {
  return (
    <div className='rounded-lg p-5 border pr-72 my-3 flex gap-2 '>
        <img className='w-36 h-20' src={img}  />
        <div className='flex flex-col gap-2' >
            
            <p className=' font-medium'>{title}</p>
            <div className='flex '>

            <p className='mr-3' ><span><Clock /></span>{date}</p><p><span><User /></span>{user}</p>
            </div>
        </div>

    </div>
  )
}

export default Prochaine