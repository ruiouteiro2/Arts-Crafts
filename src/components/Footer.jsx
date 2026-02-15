import { Facebook, Instagram, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'

const quickLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#processo', label: 'Processo' },
  { href: '#contacto', label: 'Contacto' },
]

// TikTok icon component (não existe no Lucide)
const TikTokIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/hb7rt', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/artsecrafts_portugal', label: 'Instagram' },
  { icon: TikTokIcon, href: 'https://tiktok.com/@artsecrafts_portugal', label: 'TikTok' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-craft-dark">
      <div className="container-custom section-padding !pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <a href="#inicio" className="inline-block mb-6">
              <span className="font-display text-2xl font-bold text-white">Arts&Crafts</span>
            </a>
            <p className="text-wood-400 text-sm leading-relaxed mb-6">
              Artigos artesanais em madeira, criados com paixão e dedicação. 
              Peças únicas que transformam espaços e contam histórias.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} className="w-10 h-10 bg-wood-800 rounded-lg flex items-center justify-center text-wood-400 hover:bg-craft-accent hover:text-white transition-colors">
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-wood-400 hover:text-craft-accent transition-colors text-sm">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Serviços</h4>
            <ul className="space-y-3">
              <li><span className="text-wood-400 text-sm">Mobiliário por Medida</span></li>
              <li><span className="text-wood-400 text-sm">Decoração em Madeira</span></li>
              <li><span className="text-wood-400 text-sm">Casas de Jardim</span></li>
              <li><span className="text-wood-400 text-sm">Pérgolas e Decks</span></li>
              <li><span className="text-wood-400 text-sm">Projectos Personalizados</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contactos</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+351913123096" className="flex items-center gap-3 text-wood-400 hover:text-craft-accent transition-colors text-sm">
                  <Phone size={16} /> +351 913 123 096
                </a>
              </li>
              <li>
                <a href="mailto:artsecrafts@outlook.pt" className="flex items-center gap-3 text-wood-400 hover:text-craft-accent transition-colors text-sm">
                  <Mail size={16} /> artsecrafts@outlook.pt
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 text-wood-400 text-sm">
                  <MapPin size={16} /> Sarilhos Grandes, Montijo
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-wood-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-wood-500 text-sm">
            © {new Date().getFullYear()} Arts&Crafts. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacidade" className="text-wood-500 hover:text-wood-300 text-sm transition-colors">Política de Privacidade</a>
            <a href="/termos" className="text-wood-500 hover:text-wood-300 text-sm transition-colors">Termos de Serviço</a>
          </div>
        </div>
        <div className="container-custom pb-6 text-center">
          <p className="text-wood-600 text-xs">
            Desenvolvido por <a href="https://ruiouteiro.pt" target="_blank" rel="noopener noreferrer" className="text-wood-400 hover:text-craft-accent transition-colors">ruiouteiro.pt</a>
          </p>
        </div>
      </div>

      <button onClick={scrollToTop} className="fixed bottom-6 right-6 w-12 h-12 bg-craft-accent text-white rounded-full shadow-lg flex items-center justify-center hover:bg-wood-700 transition-colors z-40">
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}
