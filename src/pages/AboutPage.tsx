import React from 'react';
import StorySection from '../components/About/StorySection';
import TeamSection from '../components/About/TeamSection';
import ValuesSection from '../components/About/ValuesSection';
const AboutPage: React.FC = () => {
  return <div className="bg-neutral-50 min-h-screen">
      <div className="bg-cover bg-center relative py-16 px-4" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1513267048331-5611cad62e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
    }}>
        <div className="absolute inset-0 bg-rose-600/85 backdrop-blur-sm"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-white">
            Our Love Story
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-white">
            How Cornelia St. Bistro House came to be
          </p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <StorySection />
        <ValuesSection />
        <TeamSection />
      </div>
    </div>;
};
export default AboutPage;