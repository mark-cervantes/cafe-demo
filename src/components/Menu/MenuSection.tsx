import React from 'react';
import MenuItem from './MenuItem';
interface MenuItemProps {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tags: string[];
}
interface MenuSectionProps {
  era: string;
  drinks: MenuItemProps[];
  food: MenuItemProps[];
  color: string;
}
const MenuSection: React.FC<MenuSectionProps> = ({
  era,
  drinks,
  food,
  color
}) => {
  if (drinks.length === 0 && food.length === 0) {
    return null;
  }
  return <section className="scroll-mt-24" id={era.toLowerCase().replace(/\s+/g, '-')}>
      <div className="mb-8">
        <h2 className={`inline-block text-3xl font-serif font-bold text-neutral-800 pb-2 border-b-2 ${color.replace('bg-', 'border-')}`}>
          {era} Era
        </h2>
      </div>
      {drinks.length > 0 && <div className="mb-10">
          <h3 className="text-xl font-medium text-neutral-700 mb-6">Drinks</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {drinks.map(drink => <MenuItem key={drink.id} item={drink} />)}
          </div>
        </div>}
      {food.length > 0 && <div>
          <h3 className="text-xl font-medium text-neutral-700 mb-6">Food</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {food.map(foodItem => <MenuItem key={foodItem.id} item={foodItem} />)}
          </div>
        </div>}
    </section>;
};
export default MenuSection;