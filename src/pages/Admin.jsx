import { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import { Trash2, Edit2, Plus, Save, X, Image, FolderOpen, ArrowLeft, Upload, Lock, LogOut, AlertCircle, CheckCircle, Star, MessageSquare, Check, Bell, Clock, Eye, EyeOff, Video, Play } from 'lucide-react'

export default function Admin() {
  const { authCredentials, login, logout, apiAvailable } = useData()
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [loginError, setLoginError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoggingIn(true)
    setLoginError('')

    // Testar credenciais com a API
    try {
      const response = await fetch('/api/gallery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic ' + btoa(`${loginForm.username}:${loginForm.password}`)
        },
        body: JSON.stringify({ test: true })
      })

      // Se não der 401, as credenciais estão correctas
      if (response.status !== 401) {
        login(loginForm.username, loginForm.password)
        setLoginError('')
      } else {
        setLoginError('Credenciais inválidas')
      }
    } catch (error) {
      // Se API não disponível, verificar credenciais hardcoded
      if (loginForm.username === 'admin' && loginForm.password === 'x@3[U9x30Ug') {
        login(loginForm.username, loginForm.password)
      } else {
        setLoginError('Credenciais inválidas')
      }
    }
    
    setIsLoggingIn(false)
  }

  if (!authCredentials) {
    return <LoginPage 
      loginForm={loginForm} 
      setLoginForm={setLoginForm} 
      handleLogin={handleLogin} 
      loginError={loginError}
      isLoggingIn={isLoggingIn}
    />
  }

  return <AdminDashboard onLogout={logout} apiAvailable={apiAvailable} />
}

// Página de Login Moderna
function LoginPage({ loginForm, setLoginForm, handleLogin, loginError, isLoggingIn }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px'}} />
      
      <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/20">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-wood-500 to-wood-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wood-600/40">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo</h1>
          <p className="text-slate-400">Painel de Administração</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Utilizador</label>
            <input
              type="text"
              value={loginForm.username}
              onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              className="w-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-wood-500 focus:ring-2 focus:ring-wood-500/20 outline-none transition-all"
              placeholder="Introduza o utilizador"
              required
              disabled={isLoggingIn}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Palavra-passe</label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              className="w-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-wood-500 focus:ring-2 focus:ring-wood-500/20 outline-none transition-all"
              placeholder="Introduza a palavra-passe"
              required
              disabled={isLoggingIn}
            />
          </div>

          {loginError && (
            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-xl border border-red-500/20">
              <AlertCircle size={16} />
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-4 bg-gradient-to-r from-wood-500 to-wood-700 text-white font-semibold rounded-xl hover:from-wood-600 hover:to-wood-800 transition-all disabled:opacity-50 shadow-lg shadow-wood-600/40"
          >
            {isLoggingIn ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                A entrar...
              </span>
            ) : 'Entrar'}
          </button>
        </form>

        <a href="/" className="flex items-center justify-center gap-2 mt-6 text-slate-400 hover:text-white transition-colors text-sm">
          ← Voltar ao site
        </a>
      </div>
    </div>
  )
}

// Dashboard de Administração melhorado para mobile
function AdminDashboard({ onLogout, apiAvailable }) {
  const { 
    galleryItems, categories, allReviews, videos,
    addGalleryItem, updateGalleryItem, deleteGalleryItem,
    addCategory, updateCategory, deleteCategory,
    uploadImage, loadAllReviews, approveReview, updateReview, deleteReview,
    uploadVideo, uploadThumbnail, addVideo, updateVideo, deleteVideo
  } = useData()

  const [activeTab, setActiveTab] = useState('gallery')

  // Carregar reviews ao iniciar para mostrar notificações
  useEffect(() => {
    loadAllReviews()
  }, [])

  // Recarregar reviews quando mudar para o tab
  useEffect(() => {
    if (activeTab === 'reviews') {
      loadAllReviews()
    }
  }, [activeTab])

  const pendingReviewsCount = allReviews?.filter(r => !r.approved).length || 0

  const [editingItem, setEditingItem] = useState(null)
  const [editingCategory, setEditingCategory] = useState(null)
  const [newCategory, setNewCategory] = useState({ name: '', description: '' })
  const [showAddCategory, setShowAddCategory] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  // Estado para upload em lote - cada item tem: file, preview, title, category, uploaded, url
  const [pendingUploads, setPendingUploads] = useState([])
  const [showBatchUpload, setShowBatchUpload] = useState(false)

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('')
        setSuccess('')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [error, success])

  // Seleccionar múltiplos ficheiros para upload em lote
  const handleBatchFileSelect = (e) => {
    const files = Array.from(e.target.files)
    if (!files.length) return

    const newPending = files.filter(file => {
      if (file.size > 10 * 1024 * 1024) {
        setError(`Imagem ${file.name} demasiado grande. Máximo 10MB.`)
        return false
      }
      return true
    }).map(file => ({
      id: Date.now() + Math.random(),
      file,
      preview: URL.createObjectURL(file),
      title: '',
      category: '',
      uploaded: false,
      url: null
    }))

    setPendingUploads(prev => [...prev, ...newPending])
  }

  // Actualizar título/categoria de um item pendente
  const updatePendingItem = (id, field, value) => {
    setPendingUploads(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  // Remover item pendente
  const removePendingItem = (id) => {
    setPendingUploads(prev => prev.filter(item => item.id !== id))
  }

  // Guardar todos os itens pendentes
  const handleSaveAllPending = async () => {
    const itemsToSave = pendingUploads.filter(item => item.title && item.category)
    
    if (itemsToSave.length === 0) {
      setError('Preencha o título e categoria de pelo menos uma foto.')
      return
    }

    setUploadingImage(true)
    setError('')
    let savedCount = 0

    try {
      for (const item of itemsToSave) {
        // Fazer upload da imagem
        const result = await uploadImage(item.file)
        
        // Adicionar à galeria
        await addGalleryItem({
          title: item.title,
          category: item.category,
          image: result.url
        })
        
        savedCount++
        // Remover da lista de pendentes
        setPendingUploads(prev => prev.filter(p => p.id !== item.id))
      }

      setSuccess(`${savedCount} foto(s) adicionada(s) com sucesso!`)
      
      if (pendingUploads.length === savedCount) {
        setShowBatchUpload(false)
      }
    } catch (err) {
      setError('Erro ao guardar. Algumas fotos podem não ter sido guardadas.')
    } finally {
      setUploadingImage(false)
    }
  }

  // Update item existente
  const handleUpdateItem = async (id, updatedData) => {
    try {
      await updateGalleryItem(id, updatedData)
      setEditingItem(null)
      setSuccess('Foto actualizada!')
    } catch (err) {
      setError('Erro ao actualizar.')
    }
  }

  // Delete item
  const handleDeleteItem = async (id) => {
    if (!confirm('Tem certeza que deseja remover esta foto?')) return
    
    try {
      await deleteGalleryItem(id)
      setSuccess('Foto removida!')
    } catch (err) {
      setError('Erro ao remover.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header Moderno */}
      <header className="bg-slate-900 text-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-wood-500 to-wood-700 rounded-xl flex items-center justify-center">
                <span className="font-bold text-lg">A</span>
              </div>
              <div>
                <h1 className="text-lg font-bold">Arts&Crafts</h1>
                <p className="text-xs text-slate-400">Painel de Administração</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full">
                <div className={`w-2 h-2 rounded-full ${apiAvailable ? 'bg-emerald-400' : 'bg-wood-500'} animate-pulse`} />
                <span className="text-xs text-slate-300">
                  {apiAvailable ? 'Online' : 'Offline'}
                </span>
              </div>
              <a href="/" className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                <Eye size={16} />
                Ver Site
              </a>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-lg transition-colors"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Toast Messages */}
      {(error || success) && (
        <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-right">
          {error && (
            <div className="flex items-center gap-3 bg-red-500 text-white px-5 py-4 rounded-xl shadow-xl mb-2">
              <AlertCircle size={20} />
              <span className="font-medium">{error}</span>
            </div>
          )}
          {success && (
            <div className="flex items-center gap-3 bg-emerald-500 text-white px-5 py-4 rounded-xl shadow-xl">
              <CheckCircle size={20} />
              <span className="font-medium">{success}</span>
            </div>
          )}
        </div>
      )}

      {/* Tabs Modernos */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto py-3">
            {[
              { id: 'gallery', label: 'Galeria', icon: Image, count: galleryItems.length },
              { id: 'videos', label: 'Vídeos', icon: Video, count: videos?.length || 0 },
              { id: 'categories', label: 'Categorias', icon: FolderOpen, count: categories.length },
              { id: 'reviews', label: 'Avaliações', icon: MessageSquare, count: allReviews?.length || 0, badge: pendingReviewsCount }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-3 px-5 py-3 text-sm font-semibold whitespace-nowrap rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-wood-500 to-wood-700 text-white shadow-lg shadow-wood-600/40'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-slate-200 text-slate-500'
                }`}>
                  {tab.count}
                </span>
                {tab.badge > 0 && (
                  <span className={`absolute -top-1 -right-1 min-w-[22px] h-[22px] flex items-center justify-center text-xs font-bold rounded-full ${
                    activeTab === tab.id 
                      ? 'bg-white text-wood-600' 
                      : 'bg-red-500 text-white animate-pulse'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Galeria */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Galeria de Fotos</h2>
                <p className="text-slate-500 mt-1">{galleryItems.length} fotos na galeria</p>
              </div>
              <button
                onClick={() => setShowBatchUpload(true)}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl hover:from-wood-600 hover:to-wood-800 transition-all font-semibold shadow-lg shadow-wood-600/40"
              >
                <Upload size={20} />
                Adicionar Fotos
              </button>
            </div>

            {/* Modal de Upload */}
            {showBatchUpload && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
                  {/* Header */}
                  <div className="flex items-center justify-between px-6 py-5 border-b bg-slate-50">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Upload de Fotos</h3>
                      <p className="text-sm text-slate-500 mt-0.5">{pendingUploads.length} foto(s) seleccionada(s)</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowBatchUpload(false)
                        setPendingUploads([])
                      }}
                      className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {/* Área de Upload */}
                  <div className="p-6 border-b">
                    <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-300 rounded-2xl cursor-pointer hover:border-wood-500 hover:bg-wood-50/50 transition-all">
                      <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-3">
                        <Upload size={28} className="text-slate-400" />
                      </div>
                      <span className="text-slate-700 font-semibold">Clique para seleccionar fotos</span>
                      <span className="text-slate-400 text-sm mt-1">ou arraste e solte aqui</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleBatchFileSelect}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Lista de Fotos Pendentes */}
                  <div className="flex-1 overflow-y-auto p-6">
                    {pendingUploads.length === 0 ? (
                      <div className="text-center py-16 text-slate-400">
                        <Image size={56} className="mx-auto mb-4 opacity-40" />
                        <p className="font-medium text-slate-500">Nenhuma foto seleccionada</p>
                        <p className="text-sm mt-1">Seleccione fotos acima para começar</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {pendingUploads.map((item) => (
                          <div key={item.id} className="flex flex-col sm:flex-row gap-4 p-4 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-colors">
                            {/* Preview */}
                            <div className="w-full sm:w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-slate-200">
                              <img 
                                src={item.preview} 
                                alt="Preview" 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            {/* Campos */}
                            <div className="flex-1 space-y-3">
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => updatePendingItem(item.id, 'title', e.target.value)}
                                placeholder="Título da foto"
                                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 focus:ring-2 focus:ring-wood-500/20 outline-none transition-all"
                              />
                              <select
                                value={item.category}
                                onChange={(e) => updatePendingItem(item.id, 'category', e.target.value)}
                                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                              >
                                <option value="">Selecione categoria</option>
                                {categories.map(cat => (
                                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                                ))}
                              </select>
                              
                              {/* Status */}
                              <div className="flex items-center justify-between">
                                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                                  item.title && item.category 
                                    ? 'bg-emerald-100 text-emerald-700' 
                                    : 'bg-wood-100 text-wood-700'
                                }`}>
                                  {item.title && item.category ? '✓ Pronta' : 'Preencha os campos'}
                                </span>
                                <button
                                  onClick={() => removePendingItem(item.id)}
                                  className="text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm flex items-center gap-1.5 transition-colors"
                                >
                                  <Trash2 size={14} />
                                  Remover
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  {pendingUploads.length > 0 && (
                    <div className="px-6 py-4 border-t bg-slate-50 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={handleSaveAllPending}
                        disabled={uploadingImage || pendingUploads.filter(i => i.title && i.category).length === 0}
                        className="flex-1 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl hover:from-wood-600 hover:to-wood-800 transition-all disabled:opacity-50 font-semibold shadow-lg shadow-wood-600/40"
                      >
                        {uploadingImage 
                          ? 'A guardar...' 
                          : `Guardar ${pendingUploads.filter(i => i.title && i.category).length} foto(s)`
                        }
                      </button>
                      <button
                        onClick={() => {
                          setShowBatchUpload(false)
                          setPendingUploads([])
                        }}
                        className="sm:w-36 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition-colors font-medium"
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Grid da Galeria */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {galleryItems.map(item => (
                <div key={item.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square">
                    <img 
                      src={item.images?.[0] || item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-semibold text-sm truncate">{item.title}</p>
                    <p className="text-white/70 text-xs">{item.category}</p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => setEditingItem(item.id)}
                        className="flex-1 py-2 bg-white/20 hover:bg-white/30 backdrop-blur text-white text-xs rounded-lg transition-colors font-medium"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="py-2 px-3 bg-red-500/80 hover:bg-red-500 text-white text-xs rounded-lg transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal de Edição */}
            {editingItem && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
                  <div className="px-6 py-5 border-b bg-slate-50">
                    <h3 className="text-xl font-bold text-slate-900">Editar Foto</h3>
                  </div>
                  {(() => {
                    const item = galleryItems.find(i => i.id === editingItem)
                    if (!item) return null
                    return (
                      <div className="p-6 space-y-4">
                        <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden">
                          <img src={item.images?.[0] || item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Título</label>
                          <input
                            type="text"
                            defaultValue={item.title}
                            onBlur={(e) => handleUpdateItem(item.id, { ...item, title: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                            placeholder="Título"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Categoria</label>
                          <select
                            defaultValue={item.category}
                            onChange={(e) => handleUpdateItem(item.id, { ...item, category: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                          >
                            {categories.map(cat => (
                              <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="pt-2">
                          <button
                            onClick={() => setEditingItem(null)}
                            className="w-full py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl font-semibold"
                          >
                            Fechar
                          </button>
                        </div>
                      </div>
                    )
                  })()}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Categorias */}
        {activeTab === 'categories' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Categorias</h2>
                <p className="text-slate-500 mt-1">{categories.length} categorias</p>
              </div>
              <button
                onClick={() => setShowAddCategory(true)}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl hover:from-wood-600 hover:to-wood-800 transition-all font-semibold shadow-lg shadow-wood-600/40"
              >
                <Plus size={20} />
                Nova Categoria
              </button>
            </div>

            {/* Add Category Modal */}
            {showAddCategory && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
                  <div className="px-6 py-5 border-b bg-slate-50 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900">Nova Categoria</h3>
                    <button
                      onClick={() => {
                        setShowAddCategory(false)
                        setNewCategory({ name: '', description: '' })
                      }}
                      className="p-2 hover:bg-slate-200 rounded-lg"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Nome *</label>
                      <input
                        type="text"
                        value={newCategory.name}
                        onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                        placeholder="Nome da categoria"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Descrição</label>
                      <textarea
                        value={newCategory.description}
                        onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none resize-none"
                        rows={3}
                        placeholder="Descrição da categoria"
                      />
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-slate-50 border-t flex gap-3">
                    <button
                      onClick={() => {
                        setShowAddCategory(false)
                        setNewCategory({ name: '', description: '' })
                      }}
                      className="flex-1 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 font-medium"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={async () => {
                        if (!newCategory.name) {
                          setError('Preencha o nome da categoria')
                          return
                        }
                        await addCategory(newCategory)
                        setNewCategory({ name: '', description: '' })
                        setShowAddCategory(false)
                        setSuccess('Categoria adicionada!')
                      }}
                      className="flex-1 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl font-semibold"
                    >
                      Criar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Categories List */}
            <div className="grid gap-4">
              {categories.map(category => (
                <div key={category.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-wood-500 to-wood-700 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {category.name.charAt(0)}
                  </div>
                  {editingCategory === category.id ? (
                    <div className="flex-1 space-y-3">
                      <input
                        type="text"
                        value={category.name}
                        onChange={(e) => updateCategory(category.id, { ...category, name: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                      />
                      <input
                        type="text"
                        value={category.description}
                        onChange={(e) => updateCategory(category.id, { ...category, description: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                        placeholder="Descrição"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setEditingCategory(null); setSuccess('Categoria actualizada!') }}
                          className="p-2.5 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => setEditingCategory(null)}
                          className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-900">{category.name}</h3>
                        <p className="text-sm text-slate-500">{category.description}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => setEditingCategory(category.id)}
                          className="p-2.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Apagar esta categoria?')) {
                              deleteCategory(category.id)
                              setSuccess('Categoria removida!')
                            }
                          }}
                          className="p-2.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Vídeos */}
        {activeTab === 'videos' && (
          <VideosManager 
            videos={videos}
            categories={categories}
            uploadVideo={uploadVideo}
            uploadThumbnail={uploadThumbnail}
            addVideo={addVideo}
            updateVideo={updateVideo}
            deleteVideo={deleteVideo}
            setSuccess={setSuccess}
            setError={setError}
          />
        )}

        {/* Tab Reviews */}
        {activeTab === 'reviews' && (
          <ReviewsManager 
            allReviews={allReviews}
            approveReview={approveReview}
            updateReview={updateReview}
            deleteReview={deleteReview}
            setSuccess={setSuccess}
          />
        )}
      </main>
    </div>
  )
}

// Gestor de Vídeos
function VideosManager({ videos, categories, uploadVideo, uploadThumbnail, addVideo, updateVideo, deleteVideo, setSuccess, setError }) {
  const [showAddVideo, setShowAddVideo] = useState(false)
  const [editingVideo, setEditingVideo] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState('')
  const [thumbnailFile, setThumbnailFile] = useState(null)
  const [thumbnailPreview, setThumbnailPreview] = useState('')
  const [videoForm, setVideoForm] = useState({
    title: '',
    category: 'Mobiliário',
    description: ''
  })

  const resetForm = () => {
    setVideoForm({ title: '', category: 'Mobiliário', description: '' })
    setVideoFile(null)
    setVideoPreview('')
    setThumbnailFile(null)
    setThumbnailPreview('')
    setShowAddVideo(false)
    setEditingVideo(null)
  }

  const handleVideoSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 100 * 1024 * 1024) {
      setError('Vídeo demasiado grande. Máximo 100MB.')
      return
    }
    setVideoFile(file)
    setVideoPreview(URL.createObjectURL(file))
  }

  const handleThumbnailSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setError('Imagem demasiado grande. Máximo 5MB.')
      return
    }
    setThumbnailFile(file)
    setThumbnailPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async () => {
    if (!videoForm.title) {
      setError('O título é obrigatório.')
      return
    }
    if (!editingVideo && !videoFile) {
      setError('Seleccione um vídeo.')
      return
    }
    
    setIsUploading(true)
    try {
      let videoUrl = editingVideo?.videoUrl || ''
      let thumbnailUrl = editingVideo?.thumbnail || ''

      // Upload vídeo se houver novo ficheiro
      if (videoFile) {
        const result = await uploadVideo(videoFile)
        if (result?.error) {
          setError('Erro no upload: ' + result.error)
          setIsUploading(false)
          return
        }
        if (result?.url) {
          videoUrl = result.url
        } else {
          setError('Erro ao fazer upload do vídeo.')
          setIsUploading(false)
          return
        }
      }

      // Upload thumbnail se houver novo ficheiro
      if (thumbnailFile) {
        const result = await uploadThumbnail(thumbnailFile)
        if (result?.url) {
          thumbnailUrl = result.url
        }
      }

      const videoData = {
        title: videoForm.title,
        category: videoForm.category,
        description: videoForm.description,
        videoUrl,
        thumbnail: thumbnailUrl
      }

      if (editingVideo) {
        await updateVideo(editingVideo.id, videoData)
        setSuccess('Vídeo actualizado!')
      } else {
        const newVideo = await addVideo(videoData)
        if (newVideo) {
          setSuccess('Vídeo adicionado!')
        } else {
          setError('Erro ao guardar vídeo na base de dados.')
          setIsUploading(false)
          return
        }
      }
      resetForm()
    } catch (err) {
      console.error('Erro:', err)
      setError('Erro ao guardar vídeo: ' + err.message)
    } finally {
      setIsUploading(false)
    }
  }

  const openEdit = (video) => {
    setVideoForm({
      title: video.title || '',
      category: video.category || 'Mobiliário',
      description: video.description || ''
    })
    setVideoPreview(video.videoUrl || '')
    setThumbnailPreview(video.thumbnail || '')
    setEditingVideo(video)
    setShowAddVideo(true)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Vídeos</h2>
          <p className="text-slate-500 mt-1">{videos?.length || 0} vídeo(s) no carrossel</p>
        </div>
        <button
          onClick={() => setShowAddVideo(true)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl hover:from-wood-600 hover:to-wood-800 transition-all font-semibold shadow-lg shadow-wood-600/40"
        >
          <Plus size={20} /> Adicionar Vídeo
        </button>
      </div>

      {/* Modal */}
      {showAddVideo && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="px-6 py-5 border-b bg-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">{editingVideo ? 'Editar Vídeo' : 'Novo Vídeo'}</h3>
              <button onClick={resetForm} className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto max-h-[60vh]">
              {/* Upload Vídeo */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Vídeo {!editingVideo && '*'}</label>
                {videoPreview ? (
                  <div className="relative rounded-xl overflow-hidden bg-slate-900">
                    <video src={videoPreview} controls className="w-full max-h-48" />
                    <button
                      type="button"
                      onClick={() => { setVideoFile(null); setVideoPreview(''); }}
                      className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-wood-500 hover:bg-wood-50/50 transition-all">
                    <Video size={32} className="text-slate-400 mb-2" />
                    <span className="text-sm font-medium text-slate-600">Seleccionar vídeo</span>
                    <span className="text-xs text-slate-400 mt-1">MP4, WebM (máx. 100MB)</span>
                    <input type="file" accept="video/mp4,video/webm,video/ogg" onChange={handleVideoSelect} className="hidden" />
                  </label>
                )}
              </div>

              {/* Upload Thumbnail */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Thumbnail</label>
                <div className="flex gap-4 items-start">
                  {thumbnailPreview ? (
                    <div className="relative">
                      <img src={thumbnailPreview} alt="Thumbnail" className="w-32 h-20 object-cover rounded-xl" />
                      <button
                        type="button"
                        onClick={() => { setThumbnailFile(null); setThumbnailPreview(''); }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-32 h-20 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-wood-500 transition-colors">
                      <Image size={20} className="text-slate-400" />
                      <span className="text-xs text-slate-500 mt-1">Imagem</span>
                      <input type="file" accept="image/*" onChange={handleThumbnailSelect} className="hidden" />
                    </label>
                  )}
                  <p className="text-xs text-slate-500 flex-1">Imagem de capa do vídeo (opcional)</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Título *</label>
                <input
                  type="text"
                  value={videoForm.title}
                  onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                  placeholder="Ex: Construção de um beliche"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Categoria</label>
                <select
                  value={videoForm.category}
                  onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                >
                  {categories?.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Descrição</label>
                <textarea
                  value={videoForm.description}
                  onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none resize-none"
                  rows={3}
                  placeholder="Descrição do vídeo..."
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t flex gap-3">
              <button
                onClick={resetForm}
                disabled={isUploading}
                className="flex-1 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 disabled:opacity-50 font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmit}
                disabled={isUploading || !videoForm.title || (!editingVideo && !videoFile)}
                className="flex-1 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    A enviar...
                  </>
                ) : (
                  editingVideo ? 'Guardar' : 'Adicionar'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Vídeos */}
      {(!videos || videos.length === 0) ? (
        <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200">
          <Video size={48} className="mx-auto mb-4 text-slate-300" />
          <p className="text-slate-500 font-medium">Nenhum vídeo adicionado</p>
          <p className="text-slate-400 text-sm mt-1">Clique em "Adicionar Vídeo" para começar</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {videos.map(video => (
            <div key={video.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex gap-5 hover:shadow-md transition-shadow">
              <div className="w-40 h-24 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                {video.thumbnail ? (
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900">
                    <Play size={32} className="text-white/50" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-900 text-lg">{video.title}</h3>
                <span className="inline-block px-3 py-1 bg-wood-100 text-wood-700 text-xs font-medium rounded-full mt-2">
                  {video.category}
                </span>
                {video.description && (
                  <p className="text-slate-500 text-sm mt-2 line-clamp-2">{video.description}</p>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => openEdit(video)}
                  className="p-2.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                  title="Editar"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => {
                    if (confirm('Remover este vídeo?')) {
                      deleteVideo(video.id)
                      setSuccess('Vídeo removido!')
                    }
                  }}
                  className="p-2.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Apagar"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Gestor de Reviews
function ReviewsManager({ allReviews, approveReview, updateReview, deleteReview, setSuccess }) {
  const [editingReview, setEditingReview] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', location: '', text: '', rating: 5 })
  const [filter, setFilter] = useState('all') // all, pending, approved

  const filteredReviews = allReviews?.filter(review => {
    if (filter === 'pending') return !review.approved
    if (filter === 'approved') return review.approved
    return true
  }) || []

  const openEdit = (review) => {
    setEditForm({
      name: review.name || '',
      location: review.location || '',
      text: review.text || '',
      rating: review.rating || 5
    })
    setEditingReview(review)
  }

  const handleSaveEdit = async () => {
    if (!editingReview) return
    await updateReview(editingReview.id, editForm)
    setEditingReview(null)
    setSuccess('Avaliação actualizada!')
  }

  const pendingCount = allReviews?.filter(r => !r.approved).length || 0
  const approvedCount = allReviews?.filter(r => r.approved).length || 0

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Avaliações</h2>
          <p className="text-slate-500 mt-1">
            {pendingCount} pendente{pendingCount !== 1 && 's'} · {approvedCount} aprovada{approvedCount !== 1 && 's'}
          </p>
        </div>
      </div>

      {/* Filtros Modernos */}
      <div className="flex gap-2 mb-6 p-1 bg-slate-100 rounded-xl w-fit">
        {[
          { id: 'all', label: 'Todas', count: allReviews?.length || 0 },
          { id: 'pending', label: 'Pendentes', count: pendingCount },
          { id: 'approved', label: 'Aprovadas', count: approvedCount }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === f.id
                ? 'bg-white shadow-sm text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Lista de Reviews */}
      {filteredReviews.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200">
          <MessageSquare size={48} className="mx-auto mb-4 text-slate-300" />
          <p className="text-slate-500 font-medium">
            {filter === 'all' ? 'Nenhuma avaliação recebida' : 
             filter === 'pending' ? 'Nenhuma avaliação pendente' : 'Nenhuma avaliação aprovada'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredReviews.map(review => (
            <div 
              key={review.id} 
              className={`bg-white rounded-xl shadow-sm border-2 p-5 transition-all ${
                review.approved ? 'border-emerald-200' : 'border-wood-200'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {review.userPhoto ? (
                    <img src={review.userPhoto} alt={review.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-slate-600 font-bold text-lg">{review.name?.charAt(0)?.toUpperCase() || '?'}</span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div>
                      <p className="font-semibold text-slate-900">{review.name || 'Anónimo'}</p>
                      <p className="text-sm text-slate-400">{review.location || 'Sem localização'}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={14} className={s <= review.rating ? 'text-wood-500 fill-wood-500' : 'text-slate-300'} />
                      ))}
                    </div>
                    <span className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
                      review.approved ? 'bg-emerald-100 text-emerald-700' : 'bg-wood-100 text-wood-700'
                    }`}>
                      {review.approved ? 'Aprovada' : 'Pendente'}
                    </span>
                  </div>
                  <p className="text-slate-600 mt-3 break-words">"{review.text}"</p>
                  {review.projectPhoto && (
                    <img src={review.projectPhoto} alt="Projecto" className="w-20 h-20 rounded-xl object-cover mt-3" />
                  )}
                  <p className="text-xs text-slate-400 mt-3">{review.date || 'N/A'}</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                {!review.approved ? (
                  <button
                    onClick={() => { approveReview(review.id, true); setSuccess('Avaliação aprovada!') }}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm hover:bg-emerald-600 font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Check size={16} /> Aprovar
                  </button>
                ) : (
                  <button
                    onClick={() => { approveReview(review.id, false); setSuccess('Avaliação desativada') }}
                    className="px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <X size={16} /> Desativar
                  </button>
                )}
                <button
                  onClick={() => openEdit(review)}
                  className="px-4 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Edit2 size={16} /> Editar
                </button>
                <button
                  onClick={() => {
                    if (confirm('Remover esta avaliação?')) {
                      deleteReview(review.id)
                      setSuccess('Avaliação removida!')
                    }
                  }}
                  className="px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-colors ml-auto"
                >
                  <Trash2 size={16} /> Apagar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Edição */}
      {editingReview && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="px-6 py-5 border-b bg-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Editar Avaliação</h3>
              <button
                onClick={() => setEditingReview(null)}
                className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nome</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                  placeholder="Nome do cliente"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Localização</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none"
                  placeholder="Cidade"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Avaliação</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setEditForm({ ...editForm, rating: star })}
                      className="hover:scale-110 transition-transform p-1"
                    >
                      <Star
                        size={28}
                        className={star <= editForm.rating ? 'text-wood-500 fill-wood-500' : 'text-slate-300'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Comentário</label>
                <textarea
                  value={editForm.text}
                  onChange={(e) => setEditForm({ ...editForm, text: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:border-wood-500 outline-none resize-none"
                  rows={4}
                  placeholder="Comentário do cliente"
                />
              </div>

              {/* Fotos */}
              {(editingReview.userPhoto || editingReview.projectPhoto) && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Fotos</label>
                  <div className="flex gap-4">
                    {editingReview.userPhoto && (
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Cliente</p>
                        <img src={editingReview.userPhoto} alt="Cliente" className="w-16 h-16 rounded-full object-cover" />
                      </div>
                    )}
                    {editingReview.projectPhoto && (
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Projecto</p>
                        <img src={editingReview.projectPhoto} alt="Projecto" className="w-16 h-16 rounded-xl object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t flex gap-3">
              <button
                onClick={() => setEditingReview(null)}
                className="flex-1 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 py-3 bg-gradient-to-r from-wood-500 to-wood-700 text-white rounded-xl font-semibold"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
