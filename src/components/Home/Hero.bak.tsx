import React from 'react';
import Button from '../UI/Button';
const Hero: React.FC = () => {
  return <div className="relative h-[85vh] min-h-[600px] bg-cover bg-center" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1601233242964-9195d68f7984?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
            Welcome to Cornelia Street
          </h1>
          <p className="text-xl md:text-2xl text-neutral-200 mb-10 max-w-2xl">
            A cozy Taylor Swift-inspired cafe in the heart of Baguio City
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/menu" size="lg" className="animate-pulse">
              View Our Menu
            </Button>
            <Button to="/location" variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
              Find Us
            </Button>
          </div>
        </div>
      </div>
      {/* High-fidelity image transition instead of gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        transform: 'scaleY(-1)',
        opacity: 0.9,
        filter: 'blur(8px)'
      }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-50 via-amber-50/80 to-transparent"></div>
      </div>
    </div>;
};
export default Hero;
// Add this CSS to your global styles or component
const styles = `
  @keyframes fade-in-down {
    0% {
      opacity: 0;
      transform: translateY(-20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-down {
    animation: fade-in-down 1s ease-out;
  }
  .animate-pulse {
    animation: pulse 2s infinite;
  }
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
`;