import React, { useState } from 'react';
import EventsList from '../components/Events/EventsList';
import EventFilters from '../components/Events/EventFilters';
import { CalendarIcon } from 'lucide-react';
export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  image: string;
  category: 'concert' | 'listening-party' | 'meet-up' | 'special';
  status: 'upcoming' | 'past';
  ticketLink?: string;
  isSoldOut?: boolean;
}
const EventsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const events: Event[] = [{
    id: 'event-1',
    title: 'Folklore Listening Party',
    date: 'May 28, 2023',
    time: '7:00 PM - 10:00 PM',
    description: 'Join us for an intimate evening as we listen to Taylor Swift\'s "folklore" album in its entirety. Enjoy special themed cocktails and appetizers while connecting with fellow Swifties.',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'listening-party',
    status: 'upcoming',
    ticketLink: '#'
  }, {
    id: 'event-2',
    title: 'Midnights Album Release Party',
    date: 'June 15, 2023',
    time: '8:00 PM - 12:00 AM',
    description: "Meet at midnight for a special celebration of Taylor's latest album. We'll have themed drinks, a special late-night menu, and plenty of photo opportunities. Dress code: Starry night!",
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'special',
    status: 'upcoming',
    ticketLink: '#'
  }, {
    id: 'event-3',
    title: 'Swiftie Trivia Night',
    date: 'June 30, 2023',
    time: '6:30 PM - 9:00 PM',
    description: 'Test your Taylor Swift knowledge at our monthly trivia night! Form teams of up to 5 people and compete for prizes. Entry includes one signature Swift-inspired drink.',
    image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'meet-up',
    status: 'upcoming',
    ticketLink: '#'
  }, {
    id: 'event-4',
    title: 'Live Acoustic Cover Session',
    date: 'July 13, 2023',
    time: '7:30 PM - 9:30 PM',
    description: "Local musicians perform acoustic covers of Taylor Swift's greatest hits. Enjoy a relaxed evening with good music, good food, and good company.",
    image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'concert',
    status: 'upcoming',
    ticketLink: '#'
  }, {
    id: 'event-5',
    title: "Red (Taylor's Version) Celebration",
    date: 'April 15, 2023',
    time: '6:00 PM - 10:00 PM',
    description: "An evening dedicated to Red (Taylor's Version). We'll have special red-themed menu items, a photo booth, and of course, the 10-minute version of All Too Well on repeat.",
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'listening-party',
    status: 'past'
  }, {
    id: 'event-6',
    title: 'Evermore Winter Solstice',
    date: 'March 20, 2023',
    time: '5:00 PM - 8:00 PM',
    description: "Celebrate the changing seasons with an evermore-themed evening. Cozy drinks, comfort food, and the haunting melodies of Taylor's second surprise album.",
    image: 'https://images.unsplash.com/photo-1513267048331-5611cad62e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'special',
    status: 'past'
  }];
  const filteredEvents = activeFilter ? events.filter(event => activeFilter === 'all' ? true : activeFilter === event.status || activeFilter === event.category) : events;
  const upcomingEvents = filteredEvents.filter(event => event.status === 'upcoming');
  const pastEvents = filteredEvents.filter(event => event.status === 'past');
  return <div className="bg-neutral-50 min-h-screen">
      <div className="bg-cover bg-center relative py-16 px-4" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
    }}>
        <div className="absolute inset-0 bg-amber-800/85 backdrop-blur-sm"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-white">
            Long Live
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-white">
            Join us for special Taylor Swift-themed events and gatherings
          </p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <EventFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
        {upcomingEvents.length > 0 && <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-800 mb-8 flex items-center">
              <CalendarIcon className="mr-2 text-amber-700" size={28} />
              Upcoming Events
            </h2>
            <EventsList events={upcomingEvents} />
          </div>}
        {pastEvents.length > 0 && <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-800 mb-8 flex items-center">
              <CalendarIcon className="mr-2 text-neutral-500" size={28} />
              Past Events
            </h2>
            <EventsList events={pastEvents} />
          </div>}
      </div>
    </div>;
};
export default EventsPage;