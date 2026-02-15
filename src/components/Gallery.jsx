import { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useData } from '../context/DataContext'

export default function Gallery() {
  const { galleryItems } = useData()
  const carouselRef = useRef(null)
  const [selectedImage, setSelectedImage] = useState(null)

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 340
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="trabalhos" className="section-padding bg-craft-cream">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-craft-accent font-medium text-sm tracking-wider uppercase mb-4">
              Galeria
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-craft-dark">
              Os Nossos Trabalhos
            </h2>
          </div>
          <p className="text-wood-600 max-w-md">
            Explore uma seleção dos nossos projectos mais recentes e descubra 
            a qualidade e dedicação em cada peça.
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-craft-dark hover:bg-craft-accent hover:text-white transition-colors hidden md:flex"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-craft-dark hover:bg-craft-accent hover:text-white transition-colors hidden md:flex"
          >
            <ChevronRight size={24} />
          </button>

          <div ref={carouselRef} className="carousel-container flex gap-6 pb-4">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="carousel-item w-[300px] md:w-[320px] group cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-craft-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 bg-craft-accent/90 text-white text-xs rounded-full mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-white font-display text-lg font-semibold">
                      {item.title}
                    </h3>
                  </div>
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand size={18} className="text-craft-dark" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-wood-500 text-sm mt-4 md:hidden">
          ← Deslize para ver mais →
        </p>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-craft-dark/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-craft-accent transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="bg-craft-dark rounded-lg overflow-hidden shadow-2xl">
              <div className="aspect-[4/3]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center">
                <span className="inline-block px-3 py-1 bg-craft-accent text-white text-sm rounded-full mb-2">
                  {selectedImage.category}
                </span>
                <h3 className="text-white font-display text-2xl font-semibold">
                  {selectedImage.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
