import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, FacebookIcon, MapPinIcon, MailIcon, PhoneIcon } from 'lucide-react';
const Footer: React.FC = () => {
  return <footer className="bg-neutral-900 text-neutral-200">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <div className="mb-4">
              <span className="text-2xl font-serif font-bold text-rose-400">
                Cornelia St.
              </span>
              <span className="ml-1 text-2xl font-serif text-neutral-200">
                Bistro House
              </span>
            </div>
            <p className="text-neutral-400 mb-4">
              A Taylor Swift-inspired cafe experience in the heart of Baguio
              City.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-neutral-400 hover:text-rose-400">
                <InstagramIcon size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-neutral-400 hover:text-rose-400">
                <FacebookIcon size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-neutral-100">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-neutral-400 hover:text-rose-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-neutral-400 hover:text-rose-400 transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-400 hover:text-rose-400 transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/location" className="text-neutral-400 hover:text-rose-400 transition-colors">
                  Find Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-neutral-400 hover:text-rose-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-neutral-400 hover:text-rose-400 transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-neutral-100">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPinIcon size={20} className="mr-2 text-rose-400 flex-shrink-0 mt-1" />
                <span className="text-neutral-400">
                  123 Cornelia Street, Session Road, Baguio City, Philippines
                </span>
              </div>
              <div className="flex items-center">
                <PhoneIcon size={20} className="mr-2 text-rose-400" />
                <span className="text-neutral-400">+63 (74) 123 4567</span>
              </div>
              <div className="flex items-center">
                <MailIcon size={20} className="mr-2 text-rose-400" />
                <span className="text-neutral-400">hello@corneliast.cafe</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-neutral-800 mt-8 pt-8 text-sm text-neutral-500 text-center">
          <p>
            © {new Date().getFullYear()} Cornelia St. Bistro House. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;