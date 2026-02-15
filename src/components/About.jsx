import { Award, Heart, Shield, Palette } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Qualidade',
    description: 'Utilizamos apenas madeiras de primeira qualidade, cuidadosamente selecionadas para cada projecto.',
  },
  {
    icon: Heart,
    title: 'Personalização',
    description: 'Cada peça é única e feita à medida das suas necessidades e preferências específicas.',
  },
  {
    icon: Shield,
    title: 'Durabilidade',
    description: 'Técnicas tradicionais aliadas a acabamentos modernos garantem peças que perduram no tempo.',
  },
  {
    icon: Palette,
    title: 'Design Artesanal',
    description: 'O toque humano em cada detalhe confere autenticidade e alma a todas as nossas criações.',
  },
]

export default function About() {
  return (
    <section id="sobre" className="section-padding bg-craft-beige">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-craft-accent font-medium text-sm tracking-wider uppercase mb-4">
            Sobre Nós
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-craft-dark mb-6">
            Dedicados à Arte da Madeira
          </h2>
          <p className="text-wood-700 text-lg leading-relaxed">
            A Arts&Crafts é uma empresa portuguesa dedicada à criação de artigos 
            em madeira, combinando técnicas artesanais tradicionais com um design 
            contemporâneo. Cada peça que produzimos conta uma história de paixão, 
            dedicação e respeito pelos materiais naturais.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/trabalhos/trabalho-5.jpg"
                alt="Trabalho artesanal Arts&Crafts"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-craft-accent/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-craft-accent" />
                </div>
                <div>
                  <p className="font-bold text-craft-dark">Feito com Amor</p>
                  <p className="text-sm text-wood-600">Em cada detalhe</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-craft-accent/20 rounded-xl -z-10" />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className="w-12 h-12 bg-craft-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-craft-accent transition-colors">
                  <feature.icon className="w-6 h-6 text-craft-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-xl font-semibold text-craft-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-wood-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
