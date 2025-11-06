'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Trophy, User } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Trophy className={`h-8 w-8 ${scrolled ? 'text-primary-600' : 'text-white'}`} />
            <span className={`text-2xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              FitChallenge
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className={`font-medium hover:text-primary-600 transition-colors ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}>
              Inicio
            </a>
            <a href="#retos" className={`font-medium hover:text-primary-600 transition-colors ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}>
              Retos
            </a>
            <a href="#como-funciona" className={`font-medium hover:text-primary-600 transition-colors ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}>
              Cómo Funciona
            </a>
            <a href="#precios" className={`font-medium hover:text-primary-600 transition-colors ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}>
              Precios
            </a>
            <button className="btn-primary flex items-center gap-2">
              <User className="h-5 w-5" />
              Iniciar Sesión
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden ${scrolled ? 'text-gray-900' : 'text-white'}`}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <a href="#inicio" className="block text-gray-700 font-medium hover:text-primary-600">
              Inicio
            </a>
            <a href="#retos" className="block text-gray-700 font-medium hover:text-primary-600">
              Retos
            </a>
            <a href="#como-funciona" className="block text-gray-700 font-medium hover:text-primary-600">
              Cómo Funciona
            </a>
            <a href="#precios" className="block text-gray-700 font-medium hover:text-primary-600">
              Precios
            </a>
            <button className="btn-primary w-full flex items-center justify-center gap-2">
              <User className="h-5 w-5" />
              Iniciar Sesión
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
