import React from 'react';
import { InstagramIcon, ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
const InstagramFeed: React.FC = () => {
  const instagramPosts = [{
    id: 'insta1',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 245,
    caption: 'Our "Look What You Made Me Brew" cold brew is perfect for those hot Baguio afternoons! ☕️ #CorneliaSt #TaylorSwiftCafe'
  }, {
    id: 'insta2',
    image: 'https://images.unsplash.com/photo-1579888071069-4c969577d801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 312,
    caption: 'The Lavender Haze is settling in... Our signature latte inspired by Midnights ✨ #LavenderHaze #MidnightsEra'
  }, {
    id: 'insta3',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 189,
    caption: 'A corner of our cafe decorated in the Folklore aesthetic. Come read a book or write your next masterpiece! 📚 #FolkloreEra'
  }, {
    id: 'insta4',
    image: 'https://images.unsplash.com/photo-1565299543923-37dd37887442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 276,
    caption: 'Our Paper Rings Pancakes are the perfect start to your day! 🥞 #LoverEra #BreakfastAtCorneliaSt'
  }, {
    id: 'insta5',
    image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 203,
    caption: 'Sparks Fly Salad - fresh, healthy, and inspired by Speak Now 💜 #SpeakNowEra #SwiftieApproved'
  }, {
    id: 'insta6',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 297,
    caption: 'Our Enchanted Berry Cheesecake is magical in every bite! ✨ #SpeakNowEra #EnchantedDessert'
  }];
  return <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-10 text-center">
          <InstagramIcon size={28} className="text-amber-700" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-800">
            @corneliastreet
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 max-w-6xl mx-auto">
          {instagramPosts.map(post => <div key={post.id} className="relative group overflow-hidden rounded-lg shadow-md aspect-square">
              <img src={post.image} alt={post.caption.split(' ').slice(0, 5).join(' ') + '...'} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white text-sm line-clamp-3">
                  {post.caption}
                </p>
                <div className="flex items-center mt-2">
                  <span className="text-white text-xs">{post.likes} likes</span>
                </div>
              </div>
            </div>)}
        </div>
        <div className="mt-8 text-center">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-amber-700 font-medium hover:text-amber-800">
            Follow us on Instagram
            <ArrowRightIcon size={16} className="ml-2" />
          </a>
        </div>
      </div>
    </section>;
};
export default InstagramFeed;