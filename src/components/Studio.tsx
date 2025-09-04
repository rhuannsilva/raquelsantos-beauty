import React from 'react';
import { Shield, Sparkles, Heart, Award } from 'lucide-react';

const Studio = () => {
  const features = [
    {
      icon: Shield,
      title: "Ambiente Seguro",
      description: "Seguimos todos os protocolos de higiene e segurança para garantir sua tranquilidade."
    },
    {
      icon: Sparkles,
      title: "Equipamentos Modernos",
      description: "Utilizamos apenas equipamentos de última geração e produtos de alta qualidade."
    },
    {
      icon: Heart,
      title: "Atendimento Personalizado",
      description: "Cada cliente recebe atenção exclusiva em um ambiente acolhedor e relaxante."
    },
    {
      icon: Award,
      title: "Certificações",
      description: "Profissionais certificadas e em constante atualização com as melhores técnicas."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Conheça nosso
            <span className="block bg-gradient-to-r from-rose-400 to-rose-500 bg-clip-text text-transparent">
              Estúdio
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Um espaço pensado especialmente para você se sentir confortável e relaxada 
            durante todo o procedimento. Ambiente clean, moderno e totalmente higienizado.
          </p>
        </div>

        {/* Studio Images */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img 
                src="https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Área de atendimento do estúdio"
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-semibold">Área de Atendimento</h3>
                <p className="text-rose-100">Conforto e privacidade</p>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img 
                src="https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Recepção acolhedora"
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-semibold">Recepção</h3>
                <p className="text-rose-100">Ambiente acolhedor</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img 
              src="/image/2.jpeg"
              alt="Sala de procedimentos"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-semibold">Sala de Procedimentos</h3>
              <p className="text-rose-100">Equipamentos de última geração</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-rose-100"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-rose-300 to-rose-400 rounded-2xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Studio;