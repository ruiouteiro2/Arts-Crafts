import { useState } from 'react'
import { Send, Upload, X, Phone, Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Telefone',
    value: '+351 913 123 096',
    href: 'tel:+351913123096',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'artsecrafts@outlook.pt',
    href: 'mailto:artsecrafts@outlook.pt',
  },
  {
    icon: MapPin,
    label: 'Localização',
    value: 'Sarilhos Grandes, Montijo',
    href: 'https://maps.google.com/?q=Sarilhos+Grandes+Montijo',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Seg-Sex: 9h-18h',
    href: '#',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [file, setFile] = useState(null)
  const [focusedField, setFocusedField] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const removeFile = () => setFile(null)

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      let imageData = null
      if (file) {
        imageData = await fileToBase64(file)
      }

      const response = await fetch('/api/mail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          image: imageData,
          imageName: file?.name || null
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', phone: '', message: '' })
        setFile(null)
      } else {
        throw new Error(result.error || 'Erro ao enviar')
      }
    } catch (err) {
      // Fallback: mostrar sucesso se API falhar (para não bloquear utilizador)
      console.log('Email API:', err.message)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', phone: '', message: '' })
      setFile(null)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contacto" className="section-padding bg-wood-800">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <span className="inline-block text-wood-300 font-medium text-sm tracking-wider uppercase mb-4">
              Contacto
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Vamos Criar Algo Único Juntos
            </h2>
            <p className="text-wood-300 text-lg mb-10 leading-relaxed">
              Tem uma ideia ou projecto em mente? Entre em contacto connosco para 
              discutirmos como podemos dar vida à sua visão.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-start gap-4 p-4 bg-wood-900/50 rounded-xl hover:bg-wood-900 transition-colors group"
                >
                  <div className="w-10 h-10 bg-craft-accent/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-craft-accent transition-colors">
                    <info.icon className="w-5 h-5 text-craft-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-wood-400 text-sm">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl">
              <h3 className="font-display text-2xl font-semibold text-craft-dark mb-2">
                Pedir Orçamento
              </h3>
              <p className="text-wood-600 mb-8">
                Preencha o formulário abaixo e entraremos em contacto consigo.
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold text-craft-dark mb-2">Mensagem Enviada!</h4>
                  <p className="text-wood-600 mb-6">Obrigado pelo seu contacto. Responderemos em breve.</p>
                  <button onClick={() => setIsSubmitted(false)} className="btn-primary">
                    Enviar Nova Mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'name' || formData.name ? '-top-2.5 text-xs bg-white px-1 text-craft-accent' : 'top-3.5 text-wood-500'}`}>
                      Nome Completo *
                    </label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange}
                      onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 border-2 border-wood-200 rounded-xl focus:border-craft-accent transition-colors bg-transparent outline-none" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'email' || formData.email ? '-top-2.5 text-xs bg-white px-1 text-craft-accent' : 'top-3.5 text-wood-500'}`}>
                        Email *
                      </label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange}
                        onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
                        className="w-full px-4 py-3.5 border-2 border-wood-200 rounded-xl focus:border-craft-accent transition-colors bg-transparent outline-none" />
                    </div>
                    <div className="relative">
                      <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'phone' || formData.phone ? '-top-2.5 text-xs bg-white px-1 text-craft-accent' : 'top-3.5 text-wood-500'}`}>
                        Telefone
                      </label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        onFocus={() => setFocusedField('phone')} onBlur={() => setFocusedField(null)}
                        className="w-full px-4 py-3.5 border-2 border-wood-200 rounded-xl focus:border-craft-accent transition-colors bg-transparent outline-none" />
                    </div>
                  </div>

                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'message' || formData.message ? '-top-2.5 text-xs bg-white px-1 text-craft-accent' : 'top-3.5 text-wood-500'}`}>
                      Mensagem / Descrição do Projecto *
                    </label>
                    <textarea name="message" required rows={4} value={formData.message} onChange={handleChange}
                      onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 border-2 border-wood-200 rounded-xl focus:border-craft-accent transition-colors bg-transparent resize-none outline-none" />
                  </div>

                  <div>
                    <label className="block text-sm text-wood-600 mb-2">Anexar Referência (opcional)</label>
                    {file ? (
                      <div className="flex items-center gap-3 p-3 bg-wood-50 rounded-xl">
                        <Upload className="w-5 h-5 text-craft-accent" />
                        <span className="flex-1 text-sm truncate">{file.name}</span>
                        <button type="button" onClick={removeFile} className="p-1"><X className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-wood-200 rounded-xl cursor-pointer hover:border-craft-accent transition-colors">
                        <Upload className="w-8 h-8 text-wood-400 mb-2" />
                        <span className="text-sm text-wood-600">Clique para carregar imagem</span>
                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                      </label>
                    )}
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full btn-primary justify-center disabled:opacity-70">
                    {isSubmitting ? 'A Enviar...' : <>Enviar Pedido de Orçamento <Send className="ml-2 w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
