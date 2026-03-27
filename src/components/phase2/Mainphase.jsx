import React from 'react'
import Headerphase2 from './Headerphase2'
import Phasecart from './Phasecart'

const Mainphase = () => {
  // هنا حطينا الـ Data متاع الـ 6 تصاور اللي عندك
  const events = [
    {
      img: "/img1.jpg", 
      pos: "Conférence Tech 2026",
      des: "La plus grande conférence technologique de l'année avec des intervenants de renommée mondiale.",
      date: "15 avril 2026",
      location: "Paris Convention Center",
      user: "342 / 500 participants",
      price: "€150"
    },
    {
      img: "/img2.jpg",
      pos: "Atelier Design UX/UI",
      des: "Apprenez les dernières techniques de design avec des experts de l'industrie.",
      date: "2 avril 2026",
      location: "Studio Créatif, Lyon",
      user: "28 / 30 participants",
      price: "€75"
    },
    {
      img: "/img3.jpg",
      pos: "Webinaire Marketing Digital",
      des: "Stratégies marketing pour 2026 : tendances et meilleures pratiques.",
      date: "28 mars 2026",
      location: "En ligne",
      user: "756 / 1000 participants",
      price: "Gratuit"
    },
    {
      img: "/img4.jpg",
      pos: "Meetup Développeurs JavaScript",
      des: "Rencontrez d'autres développeurs et partagez vos expériences autour de JS.",
      date: "25 mars 2026",
      location: "Café Tech, Marseille",
      user: "45 / 50 participants",
      price: "Gratuit"
    },
    {
      img: "/img5.jpg",
      pos: "Soirée Networking Startups",
      des: "Événement de networking pour entrepreneurs et investisseurs.",
      date: "20 mars 2026",
      location: "Le Rooftop, Paris",
      user: "100 / 100 participants",
      price: "€25"
    },
    {
      img: "/img6.jpg",
      pos: "Conférence Intelligence Artificielle",
      des: "Explorez l'avenir de l'IA avec des chercheurs et praticiens leaders.",
      date: "10 mai 2026",
      location: "Centre Innovation, Toulouse",
      user: "187 / 300 participants",
      price: "€200"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Headerphase2 />
      <div className='flex flex-wrap gap-6 p-8 justify-center'>
        {events.map((event, index) => (
          <Phasecart 
            key={index}
            img={event.img}
            pos={event.pos}
            des={event.des}
            date={event.date}
            location={event.location}
            user={event.user}
            price={event.price}
          />
        ))}
      </div>
    </div>
  )
}

export default Mainphase