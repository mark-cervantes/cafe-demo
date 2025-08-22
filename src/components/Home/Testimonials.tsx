import React from 'react';
import { StarIcon } from 'lucide-react';
interface Testimonial {
  id: string;
  name: string;
  image: string;
  text: string;
  rating: number;
  source: string;
}
const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [{
    id: '1',
    name: 'Jamie Rodriguez',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    text: 'As a Swiftie, I was enchanted by every detail of this cafe. The "All Too Well" avocado toast was absolutely delicious, and the atmosphere made me feel like I was in one of Taylor\'s music videos!',
    rating: 5,
    source: 'Google Reviews'
  }, {
    id: '2',
    name: 'Alex Chen',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    text: 'Even if you\'re not a Taylor Swift fan, the food here stands on its own. The coffee is excellent, and the pastries are some of the best in Baguio. The "Cardigan Chai" is now my go-to drink.',
    rating: 5,
    source: 'Yelp'
  }, {
    id: '3',
    name: 'Sarah Thompson',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    text: 'I came for the Taylor Swift theme but stayed for the amazing food and friendly service. The "Folklore Listening Party" was such a fun event. Can\'t wait to go back!',
    rating: 5,
    source: 'Facebook'
  }];
  return <section className="py-16 bg-cover bg-center relative" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1507914997093-fe2e80d07cde?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 mb-4">
            What Swifties Are Saying
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Don't just take our word for it, hear from our amazing customers
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map(testimonial => <div key={testimonial.id} className="bg-neutral-50/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-neutral-100">
              <div className="flex items-center mb-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                <div>
                  <h3 className="font-medium text-neutral-800">
                    {testimonial.name}
                  </h3>
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => <StarIcon key={i} size={14} className="text-amber-400 fill-amber-400" />)}
                    <span className="text-xs text-neutral-500 ml-2">
                      {testimonial.source}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-neutral-600 italic">"{testimonial.text}"</p>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Testimonials;