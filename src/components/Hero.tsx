import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="pt-20 min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">+500 clientes satisfeitas</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Sobrancelhas que
                <span className="block bg-gradient-to-r from-rose-400 to-rose-500 bg-clip-text text-transparent">
                  transformam
                </span>
                seu olhar
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Especialista em design, coloração e nanoblading. Realce sua beleza natural 
                com técnicas avançadas e resultados impecáveis.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-rose-400 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-rose-500 hover:to-rose-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group">
                Agendar Horario
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button className="border-2 border-rose-400 text-rose-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-rose-50 transition-all duration-200">
                Ver Portfólio
              </button>
            </div>
            
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img 
                src="/image/foto_header.jpeg"
                alt="Profissional trabalhando em sobrancelhas"
                className="w-full h-[600px] object-fill"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;