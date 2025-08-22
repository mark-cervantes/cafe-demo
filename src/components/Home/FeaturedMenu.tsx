import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}
const featuredItems: MenuItem[] = [{
  id: '1',
  name: 'All Too Well Avocado Toast',
  description: 'Sourdough bread topped with smashed avocado, cherry tomatoes, feta, and microgreens.',
  price: '₱280',
  image: 'https://images.unsplash.com/photo-1603046891744-1f76eb10aec1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Red'
}, {
  id: '2',
  name: 'Lavender Haze Latte',
  description: 'Espresso with steamed milk infused with lavender syrup and topped with dried lavender buds.',
  price: '₱180',
  image: 'https://images.unsplash.com/photo-1579888071069-4c969577d801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Midnights'
}, {
  id: '3',
  name: 'Enchanted Berry Cheesecake',
  description: 'Creamy cheesecake swirled with mixed berry compote on a buttery graham crust.',
  price: '₱220',
  image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Speak Now'
}];
const FeaturedMenu: React.FC = () => {
  return <section className="py-16 bg-cover bg-center relative" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1514481538271-cf9f99627ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-amber-50/90 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 mb-4">
            Featured Menu
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Our menu features Taylor Swift-inspired dishes and drinks that will
            make your taste buds sing
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map(item => <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1 border border-amber-100">
              <div className="h-48 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-medium text-neutral-800">
                    {item.name}
                  </h3>
                  <span className="font-medium text-amber-700">
                    {item.price}
                  </span>
                </div>
                <p className="text-neutral-600 mb-4">{item.description}</p>
                <div className="flex items-center">
                  <span className="text-sm text-neutral-500">From the </span>
                  <span className="ml-1 text-sm font-medium text-amber-700">
                    {item.category} Era
                  </span>
                </div>
              </div>
            </div>)}
        </div>
        <div className="mt-10 text-center">
          <Link to="/menu" className="inline-flex items-center text-amber-700 font-medium hover:text-amber-800">
            View Full Menu
            <ArrowRightIcon size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>;
};
export default FeaturedMenu;