import React from 'react';
interface EventFiltersProps {
  activeFilter: string | null;
  setActiveFilter: (filter: string | null) => void;
}
const EventFilters: React.FC<EventFiltersProps> = ({
  activeFilter,
  setActiveFilter
}) => {
  const filters = [{
    id: 'all',
    label: 'All Events'
  }, {
    id: 'upcoming',
    label: 'Upcoming'
  }, {
    id: 'past',
    label: 'Past Events'
  }, {
    id: 'concert',
    label: 'Live Music'
  }, {
    id: 'listening-party',
    label: 'Listening Parties'
  }, {
    id: 'meet-up',
    label: 'Community Meet-ups'
  }, {
    id: 'special',
    label: 'Special Events'
  }];
  return <div className="mb-10">
      <div className="flex flex-wrap justify-center gap-2 md:gap-3">
        {filters.map(filter => <button key={filter.id} onClick={() => setActiveFilter(activeFilter === filter.id ? null : filter.id)} className={`px-4 py-2 rounded-full text-sm transition-all ${activeFilter === filter.id ? 'bg-amber-700 text-white font-medium shadow-md' : 'bg-white text-neutral-600 hover:bg-neutral-100'}`}>
            {filter.label}
          </button>)}
      </div>
    </div>;
};
export default EventFilters;