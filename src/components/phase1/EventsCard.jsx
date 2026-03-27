import CategoryBar from './CategoryBar';

const EventsCard = () => {
  const categories = [
    { id: 1, label: 'Conference', count: 2 },
    { id: 2, label: 'Workshop', count: 1 },
    { id: 3, label: 'Webinar', count: 1 },
    { id: 4, label: 'Meetup', count: 1 },
    { id: 5, label: 'Social', count: 1 },
  ];

  const totalEvents = categories.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div style={{width:"800px",height:'900px'}} className="min-80 p-5 bg-white  rounded-2xl shadow-sm border border-gray-100 mt-10">
      <h2 className="text-lg font-bold text-gray-800 mb-8">Événements par catégorie</h2>
      
      {categories.map((cat) => (
        <CategoryBar 
          key={cat.id} 
          label={cat.label} 
          count={cat.count} 
          total={totalEvents} 
        />
      ))}
    </div>
  );
};

export default EventsCard;