import { Home, Armchair, TreePine, Sparkles, ArrowRight } from 'lucide-react'

const categories = [
  {
    icon: Armchair,
    title: 'Mobiliário',
    description: 'Móveis artesanais feitos à medida, combinando funcionalidade e beleza duradoura.',
    image: '/trabalhos/trabalho-3.jpg',
    items: ['Mesas', 'Estantes', 'Bancos', 'Armários'],
  },
  {
    icon: Home,
    title: 'Decoração',
    description: 'Peças decorativas únicas que trazem calor e autenticidade a qualquer espaço.',
    image: '/trabalhos/trabalho-2.jpg',
    items: ['Molduras', 'Painéis', 'Prateleiras', 'Caixas'],
  },
  {
    icon: TreePine,
    title: 'Estruturas Exteriores',
    description: 'Construções em madeira para jardim e exterior, resistentes e funcionais.',
    image: '/trabalhos/trabalho-24.jpg',
    items: ['Casas de Jardim', 'Pérgolas', 'Vedações', 'Decks'],
  },
  {
    icon: Sparkles,
    title: 'Projectos Personalizados',
    description: 'Criações únicas desenvolvidas especialmente para si, do seu sonho à realidade.',
    image: '/trabalhos/trabalho30.jpeg',
    items: ['Por Medida', 'Réplicas', 'Projectos Especiais'],
  },
]

export default function Categories() {
  return (
    <section id="produtos" className="section-padding bg-wood-800">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-wood-300 font-medium text-sm tracking-wider uppercase mb-4">
            Categorias
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            O Que Criamos
          </h2>
          <p className="text-wood-300 text-lg">
            Descubra as nossas diferentes categorias de produtos. Todos os preços 
            são definidos por orçamento, permitindo-nos adaptar cada projecto às 
            suas necessidades e orçamento específicos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.title}
              className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute inset-0">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-craft-dark via-craft-dark/70 to-craft-dark/30" />
              </div>

              <div className="relative p-6 md:p-8 min-h-[360px] flex flex-col justify-end">
                <div className="w-14 h-14 bg-craft-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-craft-accent transition-colors">
                  <category.icon className="w-7 h-7 text-craft-accent group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {category.title}
                </h3>
                <p className="text-wood-200 text-sm mb-6 leading-relaxed">
                  {category.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/80 text-sm">
                      <span className="w-1.5 h-1.5 bg-craft-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 text-craft-accent hover:text-wood-300 font-medium text-sm transition-colors group/link"
                >
                  Pedir Orçamento
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-wood-900/50 rounded-full">
            <div className="w-3 h-3 bg-craft-accent rounded-full animate-pulse" />
            <p className="text-wood-300 text-sm">
              Todos os produtos são feitos sob encomenda e o preço varia conforme o projecto
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
