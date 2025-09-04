import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: "https://images.pexels.com/photos/3997324/pexels-photo-3997324.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Design de sobrancelhas antes e depois",
      category: "Design"
    },
    {
      src: "https://images.pexels.com/photos/6663334/pexels-photo-6663334.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Coloração de sobrancelhas",
      category: "Coloração"
    },
    {
      src: "https://images.pexels.com/photos/5069568/pexels-photo-5069568.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Nanoblading resultado natural",
      category: "Nanoblading"
    },
    {
      src: "https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Procedimento de design",
      category: "Design"
    },
    {
      src: "https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Resultado final coloração",
      category: "Coloração"
    },
    {
      src: "https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Micropigmentação natural",
      category: "Nanoblading"
    },
    {
      src: "https://images.pexels.com/photos/7755620/pexels-photo-7755620.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Design personalizado",
      category: "Design"
    },
    {
      src: "https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=600",
      alt: "Resultado profissional",
      category: "Nanoblading"
    }
  ];

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nosso Portfólio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veja alguns dos nossos trabalhos realizados. Cada resultado é único e 
            personalizado para realçar a beleza natural de cada cliente.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300"
              onClick={() => openModal(index)}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-sm font-semibold">{image.category}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-white hover:text-rose-300 transition-colors duration-200 z-10"
              >
                <X className="w-8 h-8" />
              </button>
              
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-rose-300 transition-colors duration-200 z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-rose-300 transition-colors duration-200 z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              <img 
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-full object-contain rounded-lg"
              />
              
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-lg font-semibold">{galleryImages[selectedImage].category}</div>
                <div className="text-sm opacity-80">{galleryImages[selectedImage].alt}</div>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6 text-lg">
            Gostou do que viu? Que tal ser a próxima a ter sobrancelhas perfeitas?
          </p>
          <button className="bg-gradient-to-r from-rose-400 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-rose-500 hover:to-rose-600 transform hover:scale-105 transition-all duration-200 shadow-lg">
            Agendar Meu Horário
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;