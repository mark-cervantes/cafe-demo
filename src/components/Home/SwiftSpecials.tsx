import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../UI/Button';
const SwiftSpecials: React.FC = () => {
  const specialItems = [{
    id: 'special-1',
    name: 'The Eras Tour Platter',
    description: 'A sampler of our most popular items from each era, perfect for sharing',
    price: '₱550',
    image: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    highlight: 'Limited Time Only'
  }, {
    id: 'special-2',
    name: 'Bejeweled Brunch Set',
    description: 'Weekend brunch special with eggs, avocado toast, fresh fruit, and a signature drink',
    price: '₱420',
    image: 'https://images.unsplash.com/photo-1611601184963-9d1de9b79d25?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    highlight: 'Weekend Only'
  }];
  return <section className="py-16 bg-cover bg-center relative" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-gradient-to-r from-[#f8f4e8]/95 to-[#f8f4e8]/85"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800 mb-4">
            Swift Specials
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Limited time offerings and signature dishes you won't want to miss
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {specialItems.map(item => <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-md flex flex-col md:flex-row border border-amber-100">
              <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="md:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <div className="mb-1">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                      {item.highlight}
                    </span>
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-neutral-800">
                      {item.name}
                    </h3>
                    <span className="font-medium text-amber-700">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-neutral-600 mb-4">{item.description}</p>
                </div>
                <Button to="/menu" variant="outline" size="sm" className="border-amber-700 text-amber-700 hover:bg-amber-50">
                  Order Now
                </Button>
              </div>
            </div>)}
        </div>
        <div className="mt-10 text-center">
          <Link to="/menu" className="inline-flex items-center text-amber-700 font-medium hover:text-amber-800">
            View All Specials
            <ArrowRightIcon size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>;
};
export default SwiftSpecials;