import React from 'react'
import Title from './Title'
import Carte from './Carte'
import Prochaine from './Prochaine'
import { Link } from 'react-router-dom'
import EventsCard from './EventsCard'
import EventTable from './EventTable'

const Phase1 = () => {
  return (
    <div >
        <Title />
        <div className='flex gap-9'>
        <Carte des="Événements à venir" num="5" icon="Calendar" bgColor="bg-blue-100" iconcolor="text-blue-600" />
        <Carte des="Total participants" num="1458" icon="Users" bgColor="bg-green-100" iconcolor="text-green-600" />
        <Carte des="Revenus totaux" num="€93300" icon="Euro" bgColor="bg-yellow-100" iconcolor="text-yellow-600" />
        <Carte des="Taux de remplissage" num="84%" icon="TrendingUp" bgColor="bg-purple-100" iconcolor="text-purple-600" />
        </div>
        <section className='flex gap-4' >
            <div className='rounded-lg px-4 border-2 mt-3 shadow py-5  '>
                <div className='flex justify-between w-full mb-20' >
                    <h1 className='uppercase font-medium text-xl mt-4 ' >Prochaine événement</h1>
                    <Link to='/events' className='text-blue-700 mt-5 underline' >voir tous</Link>
                </div>
            <div>
                <Prochaine img="./img1.jpg" title="Webinaire Marketing Digital" date="28 mars" user="756/1000" />
                <Prochaine img="./img2.jpg" title="Conférence Tech 2026" date="15 avr" user="342/500" />
                <Prochaine img="./img3.jpg" title="Conférence Intelligence Artificielle" date="10 mai" user="456/600" />
                <Prochaine img="./img4.jpg" title="Meetup Développeurs JavaScript" date="25 mars" user="123/200" />
            </div>
            </div>
            <div  className='flex flex-col'>
                 
                    <EventsCard />

            </div>
             
                
            
        </section>
        <div>
            <div className='flex justify-between w-full mb-20' >
                    <h1 className='uppercase font-medium text-xl  ' >Prochaine événement</h1>
                    <Link to='/participants' className='text-blue-700 mt-2 underline' >voir tous</Link>
                </div>
            <EventTable />
        </div>

        </div>
  )
}

export default Phase1