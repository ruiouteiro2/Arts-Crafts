import { Lightbulb, PenTool, Hammer, Truck } from 'lucide-react'

const steps = [
  {
    icon: Lightbulb,
    title: 'Ideia / Pedido',
    description: 'Partilhe connosco a sua ideia ou necessidade. Ouvimos atentamente para compreender exactamente o que pretende.',
  },
  {
    icon: PenTool,
    title: 'Desenho e Proposta',
    description: 'Desenvolvemos um desenho ou esboço do projecto e apresentamos uma proposta detalhada com orçamento.',
  },
  {
    icon: Hammer,
    title: 'Fabrico',
    description: 'Com a aprovação, iniciamos o fabrico artesanal da sua peça, com todo o cuidado e atenção ao detalhe.',
  },
  {
    icon: Truck,
    title: 'Entrega',
    description: 'Após a conclusão e verificação de qualidade, entregamos a sua peça pronta a brilhar no seu espaço.',
  },
]

export default function Process() {
  return (
    <section id="processo" className="section-padding bg-craft-beige">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-craft-accent font-medium text-sm tracking-wider uppercase mb-4">
            Como Trabalhamos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-craft-dark mb-6">
            O Nosso Processo
          </h2>
          <p className="text-wood-600 text-lg">
            Um processo simples e transparente, do primeiro contacto até à entrega 
            da sua peça personalizada.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-craft-accent/20 via-craft-accent to-craft-accent/20" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="relative group">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-craft-accent text-white rounded-full flex items-center justify-center text-sm font-bold z-10">
                    {index + 1}
                  </div>

                  <div className="w-16 h-16 bg-craft-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-craft-accent transition-colors">
                    <step.icon className="w-8 h-8 text-craft-accent group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="font-display text-xl font-semibold text-craft-dark mb-3">
                    {step.title}
                  </h3>
                  <p className="text-wood-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <svg className="w-6 h-6 text-craft-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="#contacto" className="btn-primary">
            Iniciar o Meu Projecto
          </a>
        </div>
      </div>
    </section>
  )
}
