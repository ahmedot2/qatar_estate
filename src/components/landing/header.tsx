"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { EstateLogo } from '../icons';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-black/80 backdrop-blur-sm shadow-lg shadow-black/20' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <div className="flex-1 flex justify-start">
             <EstateLogo className={cn(
               "h-5 w-auto transition-opacity duration-300",
               isScrolled ? 'opacity-100' : 'opacity-0'
             )} />
          </div>
          <nav className="flex-1 flex justify-center">
             {/* Navigation can be added here */}
          </nav>
          <div className="flex-1 flex justify-end">
            {/* Action button can be added here */}
          </div>
        </div>
      </div>
    </header>
  );
}
