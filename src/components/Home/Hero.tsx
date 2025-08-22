import React from 'react';
import Button from '../UI/Button';
const Hero: React.FC = () => {
  return <div className="relative h-[80vh] min-h-[500px] bg-cover bg-center" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
          Welcome to Cornelia Street
        </h1>
        <p className="text-xl md:text-2xl text-neutral-200 mb-8 max-w-2xl">
          A Taylor Swift-inspired cafe experience in the heart of Baguio City
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button to="/menu" size="lg">
            View Our Menu
          </Button>
          <Button to="/location" variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
            Find Us
          </Button>
        </div>
      </div>
    </div>;
};
export default Hero;