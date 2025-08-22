import React from 'react';
interface MenuItemProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: string;
    image: string;
    tags: string[];
  };
}
const MenuItem: React.FC<MenuItemProps> = ({
  item
}) => {
  return <div className="bg-white rounded-lg overflow-hidden shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="h-48 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-lg font-medium text-neutral-800">{item.name}</h4>
          <span className="font-medium text-rose-600">{item.price}</span>
        </div>
        <p className="text-neutral-600 text-sm mb-4">{item.description}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag, index) => <span key={index} className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-full">
              {tag}
            </span>)}
        </div>
      </div>
    </div>;
};
export default MenuItem;