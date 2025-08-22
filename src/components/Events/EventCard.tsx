import React from 'react';
import { CalendarIcon, ClockIcon, ArrowRightIcon } from 'lucide-react';
import Button from '../UI/Button';
import { Event } from '../../pages/EventsPage';
interface EventCardProps {
  event: Event;
}
const EventCard: React.FC<EventCardProps> = ({
  event
}) => {
  const isPast = event.status === 'past';
  const categoryLabels = {
    concert: 'Live Music',
    'listening-party': 'Listening Party',
    'meet-up': 'Community Meet-up',
    special: 'Special Event'
  };
  return <div className={`bg-white rounded-lg overflow-hidden shadow-md ${isPast ? 'opacity-75' : ''}`}>
      <div className="h-48 overflow-hidden relative">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute top-0 right-0 bg-amber-700 text-white px-3 py-1 text-xs font-medium">
          {categoryLabels[event.category]}
        </div>
        {event.isSoldOut && <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="bg-red-600 text-white px-4 py-2 font-bold rounded transform rotate-12">
              SOLD OUT
            </span>
          </div>}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-neutral-800 mb-3">
          {event.title}
        </h3>
        <div className="flex items-center mb-2">
          <CalendarIcon size={16} className="text-amber-700 mr-2" />
          <span className="text-neutral-600 text-sm">{event.date}</span>
        </div>
        <div className="flex items-center mb-4">
          <ClockIcon size={16} className="text-amber-700 mr-2" />
          <span className="text-neutral-600 text-sm">{event.time}</span>
        </div>
        <p className="text-neutral-600 text-sm mb-5 line-clamp-3">
          {event.description}
        </p>
        {!isPast && !event.isSoldOut && <Button to={event.ticketLink || '#'} variant="primary" className="w-full bg-amber-700 hover:bg-amber-800">
            Reserve Your Spot
          </Button>}
        {isPast && <div className="flex justify-center">
            <span className="text-neutral-500 text-sm">Event has ended</span>
          </div>}
        {!isPast && event.isSoldOut && <div className="flex justify-center">
            <span className="text-red-600 text-sm font-medium">
              This event is sold out
            </span>
          </div>}
      </div>
    </div>;
};
export default EventCard;