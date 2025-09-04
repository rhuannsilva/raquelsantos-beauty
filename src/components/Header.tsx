import React, { useState } from 'react';
import { Menu, X, Phone, Instagram } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-rose-500 bg-clip-text text-transparent">
              logo
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Início
            </a>
            <a href="#servicos" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Serviços
            </a>
            <a href="#sobre" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Sobre
            </a>
            <a href="#estudio" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Estúdio
            </a>
            <a href="#galeria" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Galeria
            </a>
            <a href="#contato" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Contato
            </a>
            <div className="flex items-center space-x-4">
              <a href="tel:+5562994676720" className="flex items-center text-rose-600 hover:text-rose-700 transition-colors duration-200">
                <Phone className="w-4 h-4 mr-1" />
                <span className="text-sm">(62) 99467-6720</span>
              </a>
              <a href="https://www.instagram.com/raquelsantosbeautypmu/" className="text-rose-600 hover:text-rose-700 transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-rose-500 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-rose-100">
            <nav className="px-4 py-4 space-y-4">
              <a 
                href="#inicio" 
                className="block text-gray-700 hover:text-rose-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </a>
              <a 
                href="#servicos" 
                className="block text-gray-700 hover:text-rose-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Serviços
              </a>
              <a 
                href="#sobre" 
                className="block text-gray-700 hover:text-rose-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </a>
              <a 
                href="#estudio" 
                className="block text-gray-700 hover:text-rose-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Estúdio
              </a>
              <a 
                href="#galeria" 
                className="block text-gray-700 hover:text-rose-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Galeria
              </a>
              <a 
                href="#contato" 
                className="block text-gray-700 hover:text-rose-500 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </a>
              <div className="flex items-center justify-between pt-4 border-t border-rose-100">
                <a href="tel:+5562994676720" className="flex items-center text-rose-600">
                  <Phone className="w-4 h-4 mr-1" />
                  <span className="text-sm">(62) 99467-6720</span>
                </a>
                <a href="https://instagram.com" className="text-rose-600">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;