import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vamos conversar?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Entre em contato e agende sua consulta. Estamos prontas para transformar 
            suas sobrancelhas e realçar sua beleza natural.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Informações de Contato</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Nossa equipe está sempre disponível para esclarecer suas dúvidas e 
                ajudar você a escolher o melhor serviço para suas necessidades.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-rose-50 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Telefone</div>
                  <div className="text-gray-600">(62) 99467-6720</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-rose-50 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">E-mail</div>
                  <div className="text-gray-600">raquel.rs9075beauty@gmail.com</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-rose-50 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Endereço</div>
                  <div className="text-gray-600">Rua MB-17, Qd 34 Lt 17 Casa 2 - Res. Morada do Morro<br />Senador Canedo - GO</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-rose-50 rounded-2xl">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Horário de Funcionamento</div>
                  <div className="text-gray-600">
                    Segunda a Sexta: 9h às 18h<br />
                    Sábado: 9h às 16h
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="pt-8">
              <h4 className="font-semibold text-gray-900 mb-4">Localização</h4>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps?q=-16.700311,-49.124156&z=15&output=embed"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-8 border-t border-rose-100">
              <h4 className="font-semibold text-gray-900 mb-4">Siga-nos nas redes sociais</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://instagram.com/raquelsantosbeautypmu"
                  target='_blank'
                  className="w-12 h-12 bg-gradient-to-r from-rose-300 to-rose-400 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform duration-200"
                >
                  <Instagram className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Agende sua consulta</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-colors duration-200"
                    placeholder="Seu nome"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-colors duration-200"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-colors duration-200"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Serviço de interesse
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-colors duration-200"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="design">Design de Sobrancelhas</option>
                    <option value="coloracao">Coloração</option>
                    <option value="nanoblading">Nanoblading</option>
                    <option value="consulta">Consulta Gratuita</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Data preferencial
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-colors duration-200"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem (opcional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-colors duration-200"
                  placeholder="Conte-nos mais sobre suas expectativas..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-400 to-rose-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-rose-500 hover:to-rose-600 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center group"
              >
                Enviar mensagem
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;