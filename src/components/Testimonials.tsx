import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ana Paula Santos",
      location: "São Paulo, SP",
      rating: 5,
      text: "Simplesmente perfeito! A Mariana é uma artista. Minha sobrancelha ficou exatamente como eu sempre sonhei. Super recomendo!",
      service: "Design + Coloração",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Carla Mendes",
      location: "Rio de Janeiro, RJ",
      rating: 5,
      text: "O nanoblading foi a melhor decisão que tomei! Acordo todos os dias com a sobrancelha perfeita. Profissional incrível!",
      service: "Nanoblading",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Juliana Costa",
      location: "Belo Horizonte, MG",
      rating: 5,
      text: "Atendimento excepcional! Local super limpo e organizado. A Mariana explica todo o processo e deixa a gente super à vontade.",
      service: "Design",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Patricia Lima",
      location: "Brasília, DF",
      rating: 5,
      text: "Já era cliente de outros lugares, mas aqui encontrei a perfeição! Técnica impecável e resultado maravilhoso.",
      service: "Coloração",
      image: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Renata Silva",
      location: "Salvador, BA",
      rating: 5,
      text: "Que transformação incrível! Nunca imaginei que uma sobrancelha bem feita pudesse mudar tanto o meu rosto. Amei!",
      service: "Design + Nanoblading",
      image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    },
    {
      name: "Fernanda Oliveira",
      location: "Porto Alegre, RS",
      rating: 5,
      text: "Profissionalismo nota 10! Desde o agendamento até o pós-procedimento, tudo perfeito. Super indico!",
      service: "Nanoblading",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            O que nossas clientes dizem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A satisfação das nossas clientes é nossa maior conquista. 
            Veja alguns depoimentos de quem já transformou o olhar conosco.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-rose-100 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-gradient-to-r from-rose-300 to-rose-400 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Service */}
              <div className="mb-4">
                <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium">
                  {testimonial.service}
                </span>
              </div>

              {/* Client Info */}
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-rose-400 to-rose-500 rounded-3xl p-8 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-rose-100">Clientes Satisfeitas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-rose-100">Taxa de Satisfação</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">3+</div>
              <div className="text-rose-100">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-rose-100">Recomendação</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;