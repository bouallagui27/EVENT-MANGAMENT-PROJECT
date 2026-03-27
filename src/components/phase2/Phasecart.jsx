import { Calendar, DollarSign, MapIcon, User } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Phasecart = ({ img, pos, des, date, location, user, price,  }) => {
  return (
    <>
    <div style={{width:'470px'}} className='rounded-xl   border-2 pb-2' >
        
        <img style={{height:'200px'}} className='w-full rounded-t-xl h-60 object-cover' src={img}  />
        <Link  className='text-black mb-3'>{pos} </Link>
        <p className='w-48 mb-6 ' >{des}</p>
        <div className='flex mt-3'>
        <Calendar /><p className='ml-3'> {date}</p>
        </div>
        <div className='flex mt-2 '>
        <MapIcon /><p className='ml-3'> {location}</p>
        </div>
        <div className='flex mt-3'>
        <User /><p className='ml-3'> {user}</p>
        </div>
        <div className='flex mt-3'>
        <DollarSign /><p className='ml-3'> {price}</p>
        </div>

    </div>
    </>
  )
}

export default Phasecart