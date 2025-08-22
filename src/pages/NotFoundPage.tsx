import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';
const NotFoundPage: React.FC = () => {
  return <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 py-16">
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-800 mb-4">
        Lost in the Woods
      </h1>
      <p className="text-xl text-neutral-600 mb-8 max-w-md">
        Looks like you've taken a wrong turn. This page doesn't exist.
      </p>
      <Button to="/" size="lg">
        Return to Home
      </Button>
    </div>;
};
export default NotFoundPage;