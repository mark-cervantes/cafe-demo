import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarIcon, ClockIcon, MapPinIcon, ArrowRightIcon } from 'lucide-react';
import Button from '../UI/Button';
const UpcomingEvent: React.FC = () => {
  // Mock data for upcoming event
  const upcomingEvent = {
    id: 'event-1',
    title: 'Folklore Listening Party',
    date: 'May 28, 2023',
    time: '7:00 PM - 10:00 PM',
    location: 'Cornelia St. Bistro House',
    description: 'Join us for an intimate evening as we listen to Taylor Swift\'s "folklore" album in its entirety. Enjoy special themed cocktails and appetizers while connecting with fellow Swifties.',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  };
  return <section className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 mb-4">
            Upcoming Event
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Join us for special Taylor Swift-themed events and community
            gatherings
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-64 lg:h-auto overflow-hidden">
              <img src={upcomingEvent.image} alt={upcomingEvent.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-neutral-800 mb-4">
                  {upcomingEvent.title}
                </h3>
                <p className="text-neutral-600 mb-6">
                  {upcomingEvent.description}
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center">
                    <CalendarIcon size={18} className="text-rose-600 mr-2" />
                    <span className="text-neutral-700">
                      {upcomingEvent.date}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <ClockIcon size={18} className="text-rose-600 mr-2" />
                    <span className="text-neutral-700">
                      {upcomingEvent.time}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <MapPinIcon size={18} className="text-rose-600 mr-2" />
                    <span className="text-neutral-700">
                      {upcomingEvent.location}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Button to="/events" variant="primary">
                  RSVP for This Event
                </Button>
                <Link to="/events" className="inline-flex items-center text-rose-600 font-medium hover:text-rose-700">
                  View All Events
                  <ArrowRightIcon size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default UpcomingEvent;