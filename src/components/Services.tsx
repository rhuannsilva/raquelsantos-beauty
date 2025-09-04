import React from 'react';
import { Palette, Brush, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Brush,
      title: "Design de Sobrancelhas",
      description: "Modelagem personalizada respeitando o formato natural do seu rosto e realçando sua beleza única.",
      features: ["Medição com fio de ouro", "Técnica de visagismo", "Resultado natural", "Duração: 45min"],
      price: "A partir de R$ 80",
      image: "https://images.pexels.com/photos/3997324/pexels-photo-3997324.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: Palette,
      title: "Coloração",
      description: "Tingimento profissional com produtos de alta qualidade para um resultado duradouro e natural.",
      features: ["Cores personalizadas", "Produtos premium", "Longa duração", "Duração: 30min"],
      price: "A partir de R$ 60",
      image: "https://images.pexels.com/photos/6663334/pexels-photo-6663334.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: Zap,
      title: "Nanoblading",
      description: "Técnica avançada de micropigmentação com resultado ultra natural e duração prolongada.",
      features: ["Técnica PhiBrows", "Pigmentos importados", "Duração 12-18 meses", "Duração: 2h"],
      price: "A partir de R$ 450",
      image: "https://images.pexels.com/photos/5069568/pexels-photo-5069568.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos técnicas avançadas e personalizadas para realçar a beleza natural 
            das suas sobrancelhas com resultados profissionais
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="group bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-rose-100"
              >
                {/* Service Image */}
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-900/30 to-transparent"></div>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-r from-rose-300 to-rose-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  
                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-rose-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price and CTA */}
                  <div className="pt-4 border-t border-rose-200">
                    <div className="flex items-center justify-center">
                      <button className="bg-white text-rose-500 px-6 py-2 rounded-full font-semibold hover:bg-rose-50 transition-colors duration-200 border border-rose-200">
                        Agendar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;