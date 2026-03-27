import React from 'react'

const headerphase2 = () => {
  return (
    <div className='flex flex-col gap-4'>
        <h1 className='text-3xl ' >Événements</h1>
        <p>Gérez tous vos événements en un seul endroit</p>
        <div className='flex gap-4'>
        <input className='w-full h-12 rounded-lg bg-gray-200 pl-5 border-none' placeholder='recherche un evenement' type="search" />
        <button className='bg-indigo-500 text-white p-3 rounded-lg hover:bg-indigo-600 transition'>Rechercher</button>
        </div>
    </div>
  )
}

export default headerphase2