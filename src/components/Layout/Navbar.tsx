import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navLinks = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'Menu',
    path: '/menu'
  }, {
    name: 'Our Story',
    path: '/about'
  }, {
    name: 'Find Us',
    path: '/location'
  }, {
    name: 'Gallery',
    path: '/gallery'
  }, {
    name: 'Events',
    path: '/events'
  }];
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  return <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200 shadow-sm">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <span className="text-xl md:text-2xl font-serif font-bold text-rose-600">
            Cornelia St.
          </span>
          <span className="ml-1 text-xl md:text-2xl font-serif text-neutral-800">
            Bistro House
          </span>
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map(link => <Link key={link.path} to={link.path} className={`font-medium transition-colors ${isActive(link.path) ? 'text-rose-600 border-b-2 border-rose-600' : 'text-neutral-700 hover:text-rose-600'}`}>
              {link.name}
            </Link>)}
        </div>
        {/* Mobile Navigation Toggle */}
        <button className="md:hidden text-neutral-800" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
          {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </nav>
      {/* Mobile Navigation Menu */}
      {isMenuOpen && <div className="md:hidden bg-white border-b border-neutral-200 shadow-md">
          <div className="container mx-auto px-4 py-2 flex flex-col space-y-3">
            {navLinks.map(link => <Link key={link.path} to={link.path} className={`py-2 font-medium transition-colors ${isActive(link.path) ? 'text-rose-600' : 'text-neutral-700 hover:text-rose-600'}`} onClick={() => setIsMenuOpen(false)}>
                {link.name}
              </Link>)}
          </div>
        </div>}
    </header>;
};
export default Navbar;