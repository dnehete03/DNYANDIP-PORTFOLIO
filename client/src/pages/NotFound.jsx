import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';
import Button from '../components/ui/Button';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#050814] flex items-center justify-center p-4 relative overflow-hidden text-center">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-md mx-auto space-y-6">
        <div className="text-7xl md:text-9xl font-heading font-extrabold bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          404
        </div>
        <h1 className="text-2xl font-heading font-bold text-white">
          Signal Lost in Cyberspace
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          The requested coordinate or case study cannot be located in this sector.
        </p>

        <div className="pt-2">
          <Link to="/">
            <Button variant="primary" size="md" icon={Home}>
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
