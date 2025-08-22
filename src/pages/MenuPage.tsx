import React, { useState } from 'react';
import MenuSection from '../components/Menu/MenuSection';
import { MenuIcon } from 'lucide-react';
const MenuPage: React.FC = () => {
  const [activeEra, setActiveEra] = useState<string | null>(null);
  const menuEras = [{
    id: 'debut',
    name: 'Taylor Swift',
    color: 'bg-emerald-100',
    year: '2006'
  }, {
    id: 'fearless',
    name: 'Fearless',
    color: 'bg-amber-100',
    year: '2008'
  }, {
    id: 'speaknow',
    name: 'Speak Now',
    color: 'bg-purple-100',
    year: '2010'
  }, {
    id: 'red',
    name: 'Red',
    color: 'bg-rose-100',
    year: '2012'
  }, {
    id: '1989',
    name: '1989',
    color: 'bg-sky-100',
    year: '2014'
  }, {
    id: 'reputation',
    name: 'Reputation',
    color: 'bg-neutral-100',
    year: '2017'
  }, {
    id: 'lover',
    name: 'Lover',
    color: 'bg-pink-100',
    year: '2019'
  }, {
    id: 'folklore',
    name: 'Folklore',
    color: 'bg-gray-100',
    year: '2020'
  }, {
    id: 'evermore',
    name: 'Evermore',
    color: 'bg-amber-50',
    year: '2020'
  }, {
    id: 'midnights',
    name: 'Midnights',
    color: 'bg-indigo-100',
    year: '2022'
  }];
  // Menu data organized by era
  const menuData = {
    debut: {
      drinks: [{
        id: 'debut-1',
        name: 'Tim McGraw Sweet Tea',
        description: 'Southern-style sweet tea with a hint of peach and mint',
        price: '₱160',
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Signature', 'Cold']
      }, {
        id: 'debut-2',
        name: "Mary's Song Mocha",
        description: 'Rich chocolate mocha with caramel drizzle and whipped cream',
        price: '₱190',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Hot', 'Sweet']
      }],
      food: [{
        id: 'debut-3',
        name: 'Our Song Oatmeal',
        description: 'Hearty oatmeal with fresh berries, honey, and toasted almonds',
        price: '₱220',
        image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Healthy']
      }]
    },
    fearless: {
      drinks: [{
        id: 'fearless-1',
        name: 'Love Story Latte',
        description: 'Vanilla latte with rose-infused syrup and edible gold dust',
        price: '₱195',
        image: 'https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Signature', 'Hot']
      }],
      food: [{
        id: 'fearless-2',
        name: 'Fifteen French Toast',
        description: 'Brioche french toast with maple syrup, fresh strawberries, and powdered sugar',
        price: '₱250',
        image: 'https://images.unsplash.com/photo-1639108094328-2b94a49b1c4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Sweet']
      }, {
        id: 'fearless-3',
        name: 'White Horse Waffle',
        description: 'Belgian waffle with white chocolate chips, whipped cream, and raspberry compote',
        price: '₱230',
        image: 'https://images.unsplash.com/photo-1562376552-0d160a2f35b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Sweet']
      }]
    },
    speaknow: {
      drinks: [{
        id: 'speaknow-1',
        name: 'Enchanted Elderflower Spritz',
        description: 'Sparkling elderflower drink with fresh berries and mint',
        price: '₱170',
        image: 'https://images.unsplash.com/photo-1560508180-03f285f67ded?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Refreshing', 'Cold']
      }],
      food: [{
        id: 'speaknow-2',
        name: 'Sparks Fly Salad',
        description: 'Arugula salad with strawberries, goat cheese, candied pecans, and balsamic glaze',
        price: '₱280',
        image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Healthy', 'Lunch']
      }, {
        id: 'speaknow-3',
        name: 'Enchanted Berry Cheesecake',
        description: 'Creamy cheesecake swirled with mixed berry compote on a buttery graham crust',
        price: '₱220',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Dessert', 'Sweet']
      }]
    },
    red: {
      drinks: [{
        id: 'red-1',
        name: 'Red Velvet Hot Chocolate',
        description: 'Rich hot chocolate with red velvet flavor, topped with cream cheese whip',
        price: '₱185',
        image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Hot', 'Sweet']
      }, {
        id: 'red-2',
        name: '22 Tonic',
        description: 'Refreshing hibiscus tea with ginger, lemon, and a touch of honey',
        price: '₱165',
        image: 'https://images.unsplash.com/photo-1560023907-5f339537551d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Refreshing']
      }],
      food: [{
        id: 'red-3',
        name: 'All Too Well Avocado Toast',
        description: 'Sourdough bread topped with smashed avocado, cherry tomatoes, feta, and microgreens',
        price: '₱280',
        image: 'https://images.unsplash.com/photo-1603046891744-1f76eb10aec1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Healthy']
      }]
    },
    '1989': {
      drinks: [{
        id: '1989-1',
        name: 'Blank Space Bubble Tea',
        description: 'Classic milk tea with brown sugar boba pearls and cream foam',
        price: '₱175',
        image: 'https://images.unsplash.com/photo-1558857563-c0c6ee6ff8e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Sweet']
      }],
      food: [{
        id: '1989-2',
        name: 'Shake It Off Shakshuka',
        description: 'Spiced tomato sauce with poached eggs, feta, and fresh herbs, served with sourdough',
        price: '₱290',
        image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Spicy']
      }, {
        id: '1989-3',
        name: 'Style Sandwich',
        description: 'Grilled chicken with pesto, mozzarella, roasted red peppers on ciabatta',
        price: '₱260',
        image: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Lunch', 'Savory']
      }]
    },
    reputation: {
      drinks: [{
        id: 'rep-1',
        name: 'Look What You Made Me Brew',
        description: 'Dark roast cold brew with activated charcoal and vanilla cream',
        price: '₱190',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Strong']
      }],
      food: [{
        id: 'rep-2',
        name: 'End Game Eclairs',
        description: 'Chocolate eclairs filled with vanilla custard and topped with dark chocolate glaze',
        price: '₱210',
        image: 'https://images.unsplash.com/photo-1622896784083-cc051313dbab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Dessert', 'Sweet']
      }, {
        id: 'rep-3',
        name: 'Delicate Dark Chocolate Cake',
        description: 'Rich dark chocolate cake with espresso buttercream and chocolate ganache',
        price: '₱230',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Dessert', 'Sweet']
      }]
    },
    lover: {
      drinks: [{
        id: 'lover-1',
        name: 'Cruel Summer Cooler',
        description: 'Refreshing watermelon and strawberry juice with mint and lime',
        price: '₱170',
        image: 'https://images.unsplash.com/photo-1615478503562-ec2d8aa0e24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Refreshing']
      }, {
        id: 'lover-2',
        name: "Lover's Lemonade",
        description: 'Pink lemonade with rose water, strawberries, and edible flowers',
        price: '₱165',
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Sweet']
      }],
      food: [{
        id: 'lover-3',
        name: 'Paper Rings Pancakes',
        description: 'Fluffy buttermilk pancakes with fresh berries, whipped cream, and maple syrup',
        price: '₱240',
        image: 'https://images.unsplash.com/photo-1565299543923-37dd37887442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Sweet']
      }]
    },
    folklore: {
      drinks: [{
        id: 'folklore-1',
        name: 'Cardigan Chai',
        description: 'Spiced chai latte with cinnamon, star anise, and vanilla',
        price: '₱180',
        image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Hot', 'Spicy']
      }],
      food: [{
        id: 'folklore-2',
        name: 'The 1 Breakfast Board',
        description: 'Artisanal cheese and charcuterie board with fruits, nuts, and sourdough',
        price: '₱350',
        image: 'https://images.unsplash.com/photo-1546039907-8d3112854e32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Sharing']
      }, {
        id: 'folklore-3',
        name: "Betty's Blueberry Scones",
        description: 'Freshly baked scones with blueberries, served with clotted cream and jam',
        price: '₱210',
        image: 'https://images.unsplash.com/photo-1586014734881-fce5e2b5c1c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Breakfast', 'Sweet']
      }]
    },
    evermore: {
      drinks: [{
        id: 'evermore-1',
        name: 'Willow White Mocha',
        description: 'White chocolate mocha with hazelnut and cinnamon',
        price: '₱195',
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Hot', 'Sweet']
      }, {
        id: 'evermore-2',
        name: 'Champagne Problems Mimosa',
        description: 'Non-alcoholic sparkling cider with fresh orange juice',
        price: '₱185',
        image: 'https://images.unsplash.com/photo-1662916034335-b5a471eb4e4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Brunch']
      }],
      food: [{
        id: 'evermore-3',
        name: 'Ivy Garden Salad',
        description: 'Mixed greens with apple slices, walnuts, cranberries, and maple vinaigrette',
        price: '₱260',
        image: 'https://images.unsplash.com/photo-1604497181015-76590d828b75?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Lunch', 'Healthy']
      }]
    },
    midnights: {
      drinks: [{
        id: 'midnights-1',
        name: 'Lavender Haze Latte',
        description: 'Espresso with steamed milk infused with lavender syrup and topped with dried lavender buds',
        price: '₱180',
        image: 'https://images.unsplash.com/photo-1579888071069-4c969577d801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Hot', 'Signature']
      }, {
        id: 'midnights-2',
        name: 'Midnight Rain Cold Brew',
        description: 'Smooth cold brew with blue butterfly pea flower and coconut cream',
        price: '₱190',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Cold', 'Strong']
      }],
      food: [{
        id: 'midnights-3',
        name: 'Maroon Macarons',
        description: 'Assorted macarons in various flavors including chocolate, raspberry, and vanilla',
        price: '₱210',
        image: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        tags: ['Dessert', 'Sweet']
      }]
    }
  };
  const handleEraClick = (eraId: string) => {
    setActiveEra(eraId === activeEra ? null : eraId);
  };
  return <div className="bg-neutral-50 min-h-screen">
      <div className="bg-cover bg-center relative py-16 px-4" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
    }}>
        <div className="absolute inset-0 bg-rose-600/85 backdrop-blur-sm"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-white">
            The Eras Menu
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-white">
            A culinary journey through Taylor Swift's musical evolution
          </p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        {/* Menu navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {menuEras.map(era => <button key={era.id} onClick={() => handleEraClick(era.id)} className={`px-4 py-2 rounded-full transition-all ${activeEra === era.id ? `${era.color} text-neutral-800 font-medium shadow-md` : 'bg-white text-neutral-600 hover:bg-neutral-100'}`}>
              <span className="hidden md:inline">{era.name}</span>
              <span className="md:hidden">{era.name.split(' ')[0]}</span>
              <span className="text-xs ml-1 opacity-70">({era.year})</span>
            </button>)}
        </div>
        {/* Menu sections */}
        <div className="space-y-16">
          {activeEra ? <MenuSection era={menuEras.find(era => era.id === activeEra)?.name || ''} drinks={menuData[activeEra]?.drinks || []} food={menuData[activeEra]?.food || []} color={menuEras.find(era => era.id === activeEra)?.color || ''} /> : menuEras.map(era => <MenuSection key={era.id} era={era.name} drinks={menuData[era.id]?.drinks || []} food={menuData[era.id]?.food || []} color={era.color} />)}
        </div>
        {/* Instructions */}
        <div className="mt-16 text-center">
          <p className="text-neutral-600">
            <MenuIcon className="inline-block mr-2" size={18} />
            Click on an era to filter the menu
          </p>
        </div>
      </div>
    </div>;
};
export default MenuPage;