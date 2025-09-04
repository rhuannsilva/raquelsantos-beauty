import React from 'react';
import { Award, Heart, Users, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Mariana Silva - Especialista em Sobrancelhas"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent"></div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-rose-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-rose-500">100+</div>
                <div className="text-sm text-gray-600">Clientes</div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-rose-100">
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-rose-500" />
                <div>
                  <div className="text-sm text-gray-600">Certificada</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Conheça
                <span className="block bg-gradient-to-r from-rose-400 to-rose-500 bg-clip-text text-transparent">
                  Raquel Santos
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Especialista em design de sobrancelhas com mais de 5 anos de experiência, 
                certificada internacionalmente pela ... e apaixonada por realçar 
                a beleza natural de cada cliente.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                Minha jornada começou com o desejo de ajudar mulheres a se sentirem mais 
                confiantes e bonitas. Ao longo dos anos, especializei-me nas técnicas mais 
                avançadas do mercado, sempre buscando a perfeição e naturalidade nos resultados.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Cada cliente é única, por isso trabalho com técnicas personalizadas que 
                respeitam o formato natural do rosto e realçam a beleza individual de cada uma.
              </p>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Certificação</div>
                  <div className="text-sm text-gray-600">...</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">100+ Clientes</div>
                  <div className="text-sm text-gray-600">Satisfeitas</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">3+ Anos</div>
                  <div className="text-sm text-gray-600">De experiência</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Paixão</div>
                  <div className="text-sm text-gray-600">Pela profissão</div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button className="bg-gradient-to-r from-rose-400 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-rose-500 hover:to-rose-600 transform hover:scale-105 transition-all duration-200 shadow-lg">
                Agendar Horário
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;