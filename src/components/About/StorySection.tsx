import React from 'react';
const StorySection: React.FC = () => {
  return <section className="mb-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-neutral-800 mb-8 text-center">
          The Beginning of Our Era
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <p className="text-neutral-700 mb-4">
              Cornelia St. Bistro House began as a dream shared by two lifelong
              friends and devoted Swifties, Maria and Daniel. After years of
              discussing their shared passion for Taylor Swift's music and
              delicious food, they decided to create a space where these two
              loves could coexist.
            </p>
            <p className="text-neutral-700 mb-4">
              In 2019, they found the perfect location on Session Road in Baguio
              City. The cool mountain air and artistic community of Baguio felt
              like the perfect backdrop for a cafe inspired by the poetic
              storytelling of Taylor Swift.
            </p>
            <p className="text-neutral-700">
              <em className="text-rose-600 font-medium">
                "And I hope I never lose you, hope it never ends, I'd never walk
                Cornelia Street again..."
              </em>
            </p>
          </div>
          <div className="order-first md:order-last">
            <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Cafe interior" className="rounded-lg shadow-md w-full h-auto object-cover" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="People enjoying coffee" className="rounded-lg shadow-md w-full h-auto object-cover" />
          </div>
          <div>
            <p className="text-neutral-700 mb-4">
              Named after the iconic street in New York City and the beloved
              song from Taylor's "Lover" album, Cornelia St. Bistro House opened
              its doors in October 2020, during one of the most challenging
              times for the restaurant industry.
            </p>
            <p className="text-neutral-700 mb-4">
              Despite the challenges, our community of Swifties rallied around
              us. What started as a small cafe with just a few Taylor-inspired
              menu items has grown into a beloved gathering place for fans and
              food enthusiasts alike.
            </p>
            <p className="text-neutral-700">
              Today, Cornelia St. Bistro House is more than just a cafe—it's a
              celebration of music, friendship, and the stories that bring us
              together. Each menu item, each decorated corner, and each musical
              event is designed to create an experience that honors Taylor's
              artistry and the community she has inspired.
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default StorySection;