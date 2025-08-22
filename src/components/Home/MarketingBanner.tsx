import React from 'react';
import { StarIcon } from 'lucide-react';
const MarketingBanner: React.FC = () => {
  const features = [{
    icon: <img src="https://cdn-icons-png.flaticon.com/512/5968/5968534.png" alt="TripAdvisor" className="h-6 w-6" />,
    text: 'Rated #1 Theme Cafe in Baguio City'
  }, {
    icon: <StarIcon className="h-6 w-6 text-yellow-500 fill-yellow-500" />,
    text: '4.9/5 Rating from 500+ Reviews'
  }, {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" alt="Instagram" className="h-6 w-6" />,
    text: "Featured in 'Top 10 Most Instagrammable Cafes'"
  }];
  return <div className="bg-amber-700 text-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center">
          {features.map((feature, index) => <div key={index} className="flex items-center gap-2">
              {feature.icon}
              <span className="text-sm font-medium">{feature.text}</span>
            </div>)}
        </div>
      </div>
    </div>;
};
export default MarketingBanner;