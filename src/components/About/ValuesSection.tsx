import React, { memo } from 'react';
import { HeartIcon, UsersIcon, CoffeeIcon, MusicIcon } from 'lucide-react';
const ValuesSection: React.FC = () => {
  const values = [{
    icon: <HeartIcon className="h-8 w-8 text-rose-500" />,
    title: 'Fearless Creativity',
    description: "We're not afraid to be different and express ourselves through our food, drinks, and atmosphere."
  }, {
    icon: <UsersIcon className="h-8 w-8 text-rose-500" />,
    title: 'Community & Belonging',
    description: "We create a space where everyone feels welcome, just like Taylor's music brings people together."
  }, {
    icon: <CoffeeIcon className="h-8 w-8 text-rose-500" />,
    title: 'Quality & Craftsmanship',
    description: 'Every item on our menu is crafted with care and attention to detail, using locally-sourced ingredients.'
  }, {
    icon: <MusicIcon className="h-8 w-8 text-rose-500" />,
    title: 'Storytelling Through Food',
    description: "Each dish and drink tells a story, inspired by Taylor's lyrics and musical journey."
  }];
  return <section className="py-12 mb-16 bg-cover bg-center relative rounded-xl overflow-hidden" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1511401139252-f158d3209c17?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-neutral-100/90 backdrop-blur-sm"></div>
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-serif font-bold text-neutral-800 mb-8 text-center">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-neutral-100">
              <div className="flex items-center mb-4">
                {value.icon}
                <h3 className="text-xl font-medium text-neutral-800 ml-3">
                  {value.title}
                </h3>
              </div>
              <p className="text-neutral-600">{value.description}</p>
            </div>)}
        </div>
        <div className="mt-12 text-center">
          <blockquote className="italic text-xl text-neutral-700 max-w-3xl mx-auto">
            "We're not just serving food and drinks; we're creating moments and
            memories inspired by the soundtrack of our lives."
            <footer className="text-rose-600 font-medium text-base mt-2">
              — Maria Santos, Co-founder
            </footer>
          </blockquote>
        </div>
      </div>
    </section>;
};
export default ValuesSection;