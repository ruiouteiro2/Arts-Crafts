import { useState } from 'react'
import { Star, Quote, Send, Upload, X, User, CheckCircle } from 'lucide-react'
import { useData } from '../context/DataContext'

export default function Testimonials() {
  const { reviews, submitReview, uploadReviewPhoto } = useData()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', location: '', text: '', rating: 5 })
  const [userPhotoFile, setUserPhotoFile] = useState(null)
  const [userPhotoPreview, setUserPhotoPreview] = useState('')
  const [projectPhotoFile, setProjectPhotoFile] = useState(null)
  const [projectPhotoPreview, setProjectPhotoPreview] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handlePhotoSelect = (e, type) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setError('Imagem demasiado grande. Máximo 2MB.')
      return
    }
    if (type === 'user') {
      setUserPhotoFile(file)
      setUserPhotoPreview(URL.createObjectURL(file))
    } else {
      setProjectPhotoFile(file)
      setProjectPhotoPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.text) {
      setError('O comentário é obrigatório.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      let userPhotoId = ''
      let projectPhotoId = ''
      
      if (userPhotoFile) {
        const result = await uploadReviewPhoto(userPhotoFile)
        userPhotoId = result.id // Guardar apenas o ID
      }
      if (projectPhotoFile) {
        const result = await uploadReviewPhoto(projectPhotoFile)
        projectPhotoId = result.id // Guardar apenas o ID
      }

      await submitReview({ 
        ...formData, 
        name: formData.name || 'Anónimo',
        userPhoto: userPhotoId,
        projectPhoto: projectPhotoId 
      })
      setSubmitted(true)
      setFormData({ name: '', location: '', text: '', rating: 5 })
      setUserPhotoFile(null)
      setUserPhotoPreview('')
      setProjectPhotoFile(null)
      setProjectPhotoPreview('')
    } catch (err) {
      setError(err.message || 'Erro ao submeter avaliação.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const StarRating = ({ value, onChange, readOnly = false, size = 18 }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange(star)}
          className={readOnly ? '' : 'hover:scale-110 transition-transform'}
        >
          <Star
            size={size}
            className={star <= value ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
          />
        </button>
      ))}
    </div>
  )

  return (
    <section className="section-padding bg-craft-cream">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-craft-accent font-medium text-sm tracking-wider uppercase mb-4">
            Testemunhos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-craft-dark mb-6">
            O Que Dizem os Nossos Clientes
          </h2>
          <p className="text-wood-600 text-lg mb-6">
            A satisfação dos nossos clientes é a nossa maior recompensa.
          </p>
          <button
            onClick={() => { setShowForm(!showForm); setSubmitted(false); }}
            className="btn-primary"
          >
            {showForm ? 'Fechar' : 'Deixar Avaliação'}
          </button>
        </div>

        {/* Formulário de Review */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-16">
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-green-800 mb-2">Obrigado pela sua avaliação!</h3>
                <p className="text-green-700">A sua avaliação será publicada após aprovação.</p>
                <button
                  onClick={() => { setSubmitted(false); setShowForm(false); }}
                  className="mt-4 text-green-600 hover:text-green-800"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-craft-dark mb-6">Deixe a sua avaliação</h3>
                
                {error && (
                  <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg mb-4">{error}</div>
                )}

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-craft-dark mb-1">Nome (opcional)</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-wood-200 rounded-lg focus:border-craft-accent outline-none"
                      placeholder="O seu nome ou deixe vazio para anónimo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-craft-dark mb-1">Localização (opcional)</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2 border border-wood-200 rounded-lg focus:border-craft-accent outline-none"
                      placeholder="Cidade"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-craft-dark mb-2">Avaliação *</label>
                  <StarRating value={formData.rating} onChange={(r) => setFormData({ ...formData, rating: r })} size={28} />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-craft-dark mb-1">Comentário *</label>
                  <textarea
                    value={formData.text}
                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                    className="w-full px-4 py-2 border border-wood-200 rounded-lg focus:border-craft-accent outline-none resize-none"
                    rows={4}
                    placeholder="Descreva a sua experiência com o nosso trabalho..."
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {/* Foto do cliente */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-craft-dark mb-2">A sua foto (opcional)</label>
                    {userPhotoPreview ? (
                      <div className="relative inline-block">
                        <img src={userPhotoPreview} alt="A sua foto" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
                        <button
                          type="button"
                          onClick={() => { setUserPhotoFile(null); setUserPhotoPreview(''); }}
                          className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col sm:flex-row items-center gap-2 w-full px-3 py-3 border border-dashed border-wood-300 rounded-lg cursor-pointer hover:border-craft-accent transition-colors text-center">
                        <User size={18} className="text-wood-500" />
                        <span className="text-wood-600 text-xs sm:text-sm">Foto de perfil</span>
                        <input type="file" accept="image/*" onChange={(e) => handlePhotoSelect(e, 'user')} className="hidden" />
                      </label>
                    )}
                  </div>

                  {/* Foto do projecto */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-craft-dark mb-2">Foto do projecto (opcional)</label>
                    {projectPhotoPreview ? (
                      <div className="relative inline-block">
                        <img src={projectPhotoPreview} alt="Projecto" className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover" />
                        <button
                          type="button"
                          onClick={() => { setProjectPhotoFile(null); setProjectPhotoPreview(''); }}
                          className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col sm:flex-row items-center gap-2 w-full px-3 py-3 border border-dashed border-wood-300 rounded-lg cursor-pointer hover:border-craft-accent transition-colors text-center">
                        <Upload size={18} className="text-wood-500" />
                        <span className="text-wood-600 text-xs sm:text-sm">Foto do trabalho</span>
                        <input type="file" accept="image/*" onChange={(e) => handlePhotoSelect(e, 'project')} className="hidden" />
                      </label>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-craft-accent text-white font-medium rounded-lg hover:bg-wood-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'A enviar...' : <><Send size={18} /> Enviar Avaliação</>}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Lista de Reviews */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
            >
              {/* Foto do projecto no topo se existir */}
              {review.projectPhoto && (
                <div className="aspect-video overflow-hidden rounded-t-2xl">
                  <img
                    src={review.projectPhoto}
                    alt="Projecto"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-6 flex flex-col flex-1">
                {/* Header com quote e estrelas */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-craft-accent/10 rounded-full flex items-center justify-center">
                    <Quote className="w-5 h-5 text-craft-accent" />
                  </div>
                  <StarRating value={review.rating} readOnly size={16} />
                </div>

                {/* Texto do comentário */}
                <p className="text-wood-700 leading-relaxed flex-1 mb-4">
                  "{review.text}"
                </p>

                {/* Footer com autor */}
                <div className="flex items-center gap-3 pt-4 border-t border-wood-100 mt-auto">
                  {review.userPhoto ? (
                    <img
                      src={review.userPhoto}
                      alt={review.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-craft-accent/20"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-craft-accent to-wood-600 flex items-center justify-center text-white font-semibold text-sm">
                      {(review.name || 'A')[0].toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-craft-dark truncate">{review.name || 'Anónimo'}</p>
                    {review.location && <p className="text-sm text-wood-500 truncate">{review.location}</p>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {reviews.length === 0 && (
          <div className="text-center py-12 text-wood-500">
            <p>Ainda não há avaliações. Seja o primeiro a deixar a sua!</p>
          </div>
        )}
      </div>
    </section>
  )
}
