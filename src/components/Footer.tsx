import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-rose-300 to-rose-400 bg-clip-text text-transparent mb-4">
                Raquel Santos Beauty
              </div>
              <p className="text-gray-300 leading-relaxed max-w-md">
                Especialistas em design de sobrancelhas, coloração e nanoblading. 
                Realçamos sua beleza natural com técnicas avançadas e resultados impecáveis.
              </p>
            </div>
            
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/raquelsantosbeautypmu/"
                target='_blank'
                className="w-10 h-10 bg-rose-500 rounded-lg flex items-center justify-center hover:bg-rose-600 transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Nossos Serviços</h3>
            <ul className="space-y-3">
              <li>
                <a href="#servicos" className="text-gray-300 hover:text-rose-300 transition-colors duration-200">
                  Design de Sobrancelhas
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-gray-300 hover:text-rose-300 transition-colors duration-200">
                  Coloração
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-gray-300 hover:text-rose-300 transition-colors duration-200">
                  Nanoblading
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-rose-300" />
                <span className="text-gray-300">(62) 99467-6720</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-rose-300" />
                <span className="text-gray-300">raquel.rs9075beauty@gmail.com</span>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-rose-300 mt-1" />
                <span className="text-gray-300">
                  Rua MB-17, Qd 34 Lt 17 Casa 2 - Res. Morada do Morro<br />
                  Senador Canedo - GO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-lg font-semibold mb-4">Horário de Funcionamento</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Segunda a Sexta:</span>
                  <span>9h às 18h</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado:</span>
                  <span>9h às 16h</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo:</span>
                  <span>Fechado</span>
                </div>
              </div>
            </div>

            <div className="text-center md:text-right">
              <div className="bg-gradient-to-r from-rose-400 to-rose-500 text-white px-6 py-3 rounded-full inline-block">
                <a href="#contato" className="font-semibold">
                  Agende seu horário
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 Raquel Santos Beauty. Todos os direitos reservados.
            </p>
            
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Feito com</span>
              <Heart className="w-4 h-4 text-rose-300 fill-current" />
              <span>para realçar sua beleza</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;