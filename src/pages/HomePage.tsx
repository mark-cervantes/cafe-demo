import React from 'react';
import Hero from '../components/Home/Hero';
import FeaturedMenu from '../components/Home/FeaturedMenu';
import UpcomingEvent from '../components/Home/UpcomingEvent';
const HomePage: React.FC = () => {
  return <div>
      <Hero />
      <FeaturedMenu />
      <UpcomingEvent />
    </div>;
};
export default HomePage;