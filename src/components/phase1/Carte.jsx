import React from 'react'
import { Calendar, Users, Euro, TrendingUp } from 'lucide-react'

const icons = { Calendar, Users, Euro, TrendingUp }

const Carte = ({ des, num, icon, bgColor, iconcolor }) => {
  const Icon = icons[icon]
  return (
    <div className='rounded-lg flex w-80 gap-6 items-center justify-between bg-white p-4 shadow'>
      <div className='flex flex-col mr- gap-2'>
        <p className='text-gray-500 text-sm'>{des}</p>
        <p className='text-2xl font-bold'>{num}</p>
      </div>
      <div className={`p-3 rounded-xl ${bgColor}`}>
      {Icon && <Icon size={28} className={iconcolor} />}
      </div>
    </div>
  )
}

export default Carte