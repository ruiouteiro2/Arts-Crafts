import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'
import { useData } from '../context/DataContext'

export default function Videos() {
  const { videos } = useData()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  const currentVideo = videos[currentIndex]

  const goToPrevious = () => {
    if (videoRef.current) videoRef.current.pause()
    setIsPlaying(false)
    setCurrentIndex(prev => (prev === 0 ? videos.length - 1 : prev - 1))
  }

  const goToNext = () => {
    if (videoRef.current) videoRef.current.pause()
    setIsPlaying(false)
    setCurrentIndex(prev => (prev === videos.length - 1 ? 0 : prev + 1))
  }

  const handleVideoPlay = () => setIsPlaying(true)
  const handleVideoPause = () => setIsPlaying(false)

  if (!videos || videos.length === 0) {
    return null
  }

  return (
    <section className="section-padding bg-craft-beige">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-craft-accent font-medium text-sm tracking-wider uppercase mb-4">
            Em Acção
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-craft-dark mb-6">
            Veja o Nosso Trabalho
          </h2>
          <p className="text-wood-600 text-lg">
            Acompanhe o processo de criação das nossas peças artesanais.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Vídeo Principal */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-craft-dark">
            <video
              ref={videoRef}
              key={currentVideo?.id}
              controls
              className="w-full aspect-video"
              poster={currentVideo?.thumbnail}
              onPlay={handleVideoPlay}
              onPause={handleVideoPause}
            >
              <source src={currentVideo?.videoUrl} type="video/mp4" />
              O seu browser não suporta vídeos.
            </video>

            {/* Navegação */}
            {videos.length > 1 && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all"
                  aria-label="Vídeo anterior"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all"
                  aria-label="Próximo vídeo"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}
          </div>

          {/* Info do Vídeo */}
          <div className="mt-6 text-center">
            <span className="inline-block px-3 py-1 bg-craft-accent/10 text-craft-accent text-sm font-medium rounded-full mb-2">
              {currentVideo?.category}
            </span>
            <h3 className="text-xl font-semibold text-craft-dark">
              {currentVideo?.title}
            </h3>
            {currentVideo?.description && (
              <p className="text-wood-600 mt-2">{currentVideo.description}</p>
            )}
          </div>

          {/* Indicadores / Thumbnails */}
          {videos.length > 1 && (
            <div className="flex justify-center gap-3 mt-6 flex-wrap">
              {videos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => {
                    if (videoRef.current) videoRef.current.pause()
                    setIsPlaying(false)
                    setCurrentIndex(index)
                  }}
                  className={`relative w-24 h-14 rounded-lg overflow-hidden transition-all ${
                    index === currentIndex
                      ? 'ring-2 ring-craft-accent scale-105'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  {index === currentIndex && (
                    <div className="absolute inset-0 bg-craft-accent/20 flex items-center justify-center">
                      {isPlaying ? <Pause size={16} className="text-white" /> : <Play size={16} className="text-white" />}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
