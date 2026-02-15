import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-oficina.jpg"
          alt="Oficina de carpintaria Arts&Crafts"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-craft-dark/85 via-craft-dark/70 to-craft-dark/50" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-craft-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-wood-400/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container-custom section-padding text-center md:text-left">
        <div className="max-w-3xl">
          {/* Badge - hidden on mobile */}
          <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6 animate-fade-in-up">
            <span className="w-2 h-2 bg-craft-accent rounded-full animate-pulse" />
            Artesanato em Madeira de Excelência
          </div>

          {/* Headline */}
          <h1 className="mt-8 sm:mt-0 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Da união do útil com a arte, nasce a{' '}
            <span className="text-wood-300">Arts&Crafts</span>.
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Aqui encontrará vários artigos feitos em madeira, criados com paixão, 
            dedicação e um profundo respeito pela tradição artesanal portuguesa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a href="#trabalhos" className="btn-primary group">
              Ver Trabalhos
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contacto" className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-craft-dark">
              Pedir Orçamento
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center md:text-left">
              <p className="text-3xl md:text-4xl font-bold text-white">8</p>
              <p className="text-white/60 text-sm">Anos de Experiência</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-3xl md:text-4xl font-bold text-white">500+</p>
              <p className="text-white/60 text-sm">Projectos Realizados</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-3xl md:text-4xl font-bold text-white">100%</p>
              <p className="text-white/60 text-sm">Artesanal</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#sobre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll para baixo"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  )
}
