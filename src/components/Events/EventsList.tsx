import React from 'react';
import EventCard from './EventCard';
import { Event } from '../../pages/EventsPage';
interface EventsListProps {
  events: Event[];
}
const EventsList: React.FC<EventsListProps> = ({
  events
}) => {
  if (events.length === 0) {
    return <div className="text-center py-12">
        <p className="text-neutral-500">
          No events found matching your criteria.
        </p>
      </div>;
  }
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {events.map(event => <EventCard key={event.id} event={event} />)}
    </div>;
};
export default EventsList;