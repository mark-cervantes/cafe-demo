import React, { useState } from 'react';
import Button from '../UI/Button';
const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would send the email to your server
    // For now, we'll just simulate a successful submission
    setSubmitted(true);
    setEmail('');
  };
  return <section className="py-16 bg-cover bg-center text-white relative" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1612528443702-f6741f70a049?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
  }}>
      <div className="absolute inset-0 bg-amber-900/80"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Join Our Mailing List
          </h2>
          <p className="text-lg mb-8 text-amber-100">
            Subscribe to get updates on new menu items, upcoming events, and
            exclusive offers
          </p>
          {submitted ? <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <p className="text-xl font-medium mb-2">
                Thank you for subscribing!
              </p>
              <p>
                We'll keep you updated on all things Cornelia St. Bistro House.
              </p>
            </div> : <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" required className="flex-grow px-4 py-3 rounded-md text-neutral-800 focus:outline-none focus:ring-2 focus:ring-amber-400" aria-label="Email address" />
              <Button type="submit" variant="secondary" className="bg-amber-700 hover:bg-amber-800 text-white">
                Subscribe
              </Button>
            </form>}
          <p className="mt-6 text-sm text-amber-100">
            We respect your privacy and will never share your information.
          </p>
        </div>
      </div>
    </section>;
};
export default Newsletter;