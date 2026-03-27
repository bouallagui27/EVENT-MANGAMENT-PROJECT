import React from 'react'
import { Link } from 'react-router-dom';
import { LayoutGrid, Calendar, Users, BarChart3 } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className='h-full sticky border-r-2 '>
     <div className="flex flex-col gap-2 p-4 w-64">
  
  <Link to="/dashboard" className="flex items-center gap-3 p-3 rounded-xl bg-indigo-50 hover:text-indigo-600  transition">
    <LayoutGrid size={20} />
    <span className="font-medium text-[15px]">Tableau de bord</span>
  </Link>

  <Link to="/events" className="flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-gray-50 hover:text-indigo-600 transition">
    <Calendar size={20} />
    <span className="font-medium text-[15px]">Événements</span>
  </Link>

  <Link to="/participants" className="flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-gray-50 hover:text-indigo-600 transition">
    <Users size={20} />
    <span className="font-medium text-[15px]">Participants</span>
  </Link>

  <Link to="/analytics" className="flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-gray-50 hover:text-indigo-600 transition">
    <BarChart3 size={20} />
    <span className="font-medium text-[15px]">Analyses</span>
  </Link>

</div>
      
    </div>
  )
}

export default Sidebar