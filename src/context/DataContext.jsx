import { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

// Use direct PHP server for file uploads, proxy for other requests
const API_BASE = '/api'
const UPLOAD_BASE = 'http://localhost:8001/api/'

const defaultGalleryItems = [
  { id: 1, title: 'Trabalho 1', category: 'Mobiliário', image: '/trabalhos/trabalho-1.jpg' },
  { id: 2, title: 'Trabalho 2', category: 'Decoração', image: '/trabalhos/trabalho-2.jpg' },
  { id: 3, title: 'Trabalho 3', category: 'Exterior', image: '/trabalhos/trabalho-3.jpg' },
  { id: 4, title: 'Trabalho 4', category: 'Mobiliário', image: '/trabalhos/trabalho-4.jpg' },
  { id: 5, title: 'Trabalho 5', category: 'Decoração', image: '/trabalhos/trabalho-5.jpg' },
  { id: 6, title: 'Trabalho 6', category: 'Exterior', image: '/trabalhos/trabalho-6.jpg' },
  { id: 7, title: 'Trabalho 7', category: 'Mobiliário', image: '/trabalhos/trabalho-7.jpg' },
  { id: 8, title: 'Trabalho 8', category: 'Decoração', image: '/trabalhos/trabalho-8.jpg' },
  { id: 9, title: 'Trabalho 9', category: 'Exterior', image: '/trabalhos/trabalho-9.jpg' },
  { id: 10, title: 'Trabalho 10', category: 'Mobiliário', image: '/trabalhos/trabalho-10.jpg' },
  { id: 11, title: 'Trabalho 11', category: 'Decoração', image: '/trabalhos/trabalho-11.jpg' },
  { id: 12, title: 'Trabalho 12', category: 'Exterior', image: '/trabalhos/trabalho-12.jpg' },
]

const defaultCategories = [
  { id: 1, name: 'Mobiliário', description: 'Móveis artesanais feitos à medida' },
  { id: 2, name: 'Decoração', description: 'Peças decorativas únicas' },
  { id: 3, name: 'Exterior', description: 'Estruturas para jardim e exterior' },
  { id: 4, name: 'Personalizado', description: 'Projectos especiais por medida' },
]

const defaultReviews = []

const defaultVideos = []

export function DataProvider({ children }) {
  const [galleryItems, setGalleryItems] = useState(defaultGalleryItems)
  const [categories, setCategories] = useState(defaultCategories)
  const [reviews, setReviews] = useState(defaultReviews)
  const [allReviews, setAllReviews] = useState([]) // Para admin (inclui pendentes)
  const [videos, setVideos] = useState(defaultVideos)
  const [isLoading, setIsLoading] = useState(true)
  const [apiAvailable, setApiAvailable] = useState(false)
  const [authCredentials, setAuthCredentials] = useState(() => {
    const saved = localStorage.getItem('authCredentials')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const [galleryRes, categoriesRes, reviewsRes, videosRes] = await Promise.all([
          fetch(`${API_BASE}/gallery`),
          fetch(`${API_BASE}/categories`),
          fetch(`${API_BASE}/reviews`),
          fetch(`${API_BASE}/videos`)
        ])

        if (galleryRes.ok && categoriesRes.ok) {
          const galleryData = await galleryRes.json()
          const categoriesData = await categoriesRes.json()
          
          if (Array.isArray(galleryData) && galleryData.length > 0) {
            setGalleryItems(galleryData)
          }
          if (Array.isArray(categoriesData) && categoriesData.length > 0) {
            setCategories(categoriesData)
          }
          setApiAvailable(true)
        }
        
        if (reviewsRes.ok) {
          const reviewsData = await reviewsRes.json()
          if (Array.isArray(reviewsData) && reviewsData.length > 0) {
            setReviews(reviewsData)
          }
        }

        if (videosRes.ok) {
          const videosData = await videosRes.json()
          if (Array.isArray(videosData) && videosData.length > 0) {
            setVideos(videosData)
          }
        }
      } catch (error) {
        console.log('API não disponível, usando dados locais')
        setApiAvailable(false)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  const authFetch = async (url, options = {}) => {
    if (!authCredentials) throw new Error('Não autenticado')
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': 'Basic ' + btoa(`${authCredentials.username}:${authCredentials.password}`),
      ...options.headers
    }
    return fetch(url, { ...options, headers })
  }

  const login = (username, password) => {
    const creds = { username, password }
    localStorage.setItem('authCredentials', JSON.stringify(creds))
    setAuthCredentials(creds)
  }
  const logout = () => {
    localStorage.removeItem('authCredentials')
    setAuthCredentials(null)
  }

  const uploadImage = async (file) => {
    if (!authCredentials) throw new Error('Não autenticado')
    const formData = new FormData()
    formData.append('image', file)
    const response = await fetch('/api/upload-image.php', {
      method: 'POST',
      headers: { 'Authorization': 'Basic ' + btoa(`${authCredentials.username}:${authCredentials.password}`) },
      body: formData
    })
    if (!response.ok) throw new Error('Erro ao fazer upload')
    return response.json()
  }

  const addGalleryItem = async (item) => {
    const newItem = { ...item, id: Date.now() }
    if (apiAvailable && authCredentials) {
      try {
        const response = await authFetch(`${API_BASE}/gallery`, { method: 'POST', body: JSON.stringify(item) })
        if (response.ok) {
          const savedItem = await response.json()
          setGalleryItems(prev => [...prev, savedItem])
          return savedItem
        }
      } catch (error) { console.error('Erro:', error) }
    }
    setGalleryItems(prev => [...prev, newItem])
    return newItem
  }

  const updateGalleryItem = async (id, updates) => {
    if (apiAvailable && authCredentials) {
      try { await authFetch(`${API_BASE}/gallery`, { method: 'PUT', body: JSON.stringify({ id, ...updates }) }) }
      catch (error) { console.error('Erro:', error) }
    }
    setGalleryItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item))
  }

  const deleteGalleryItem = async (id) => {
    if (apiAvailable && authCredentials) {
      try { await authFetch(`${API_BASE}/gallery`, { method: 'DELETE', body: JSON.stringify({ id }) }) }
      catch (error) { console.error('Erro:', error) }
    }
    setGalleryItems(prev => prev.filter(item => item.id !== id))
  }

  const addCategory = async (category) => {
    const newCategory = { ...category, id: Date.now() }
    if (apiAvailable && authCredentials) {
      try {
        const response = await authFetch(`${API_BASE}/categories`, { method: 'POST', body: JSON.stringify(category) })
        if (response.ok) {
          const saved = await response.json()
          setCategories(prev => [...prev, saved])
          return saved
        }
      } catch (error) { console.error('Erro:', error) }
    }
    setCategories(prev => [...prev, newCategory])
    return newCategory
  }

  const updateCategory = async (id, updates) => {
    if (apiAvailable && authCredentials) {
      try { await authFetch(`${API_BASE}/categories`, { method: 'PUT', body: JSON.stringify({ id, ...updates }) }) }
      catch (error) { console.error('Erro:', error) }
    }
    setCategories(prev => prev.map(cat => cat.id === id ? { ...cat, ...updates } : cat))
  }

  const deleteCategory = async (id) => {
    if (apiAvailable && authCredentials) {
      try { await authFetch(`${API_BASE}/categories`, { method: 'DELETE', body: JSON.stringify({ id }) }) }
      catch (error) { console.error('Erro:', error) }
    }
    setCategories(prev => prev.filter(cat => cat.id !== id))
  }

  // Review functions
  const submitReview = async (review) => {
    // Tentar API primeiro
    if (apiAvailable) {
      try {
        const response = await fetch(`${API_BASE}/reviews`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(review)
        })
        if (response.ok) {
          const result = await response.json()
          return result
        }
      } catch (e) { console.log('API falhou, guardando localmente') }
    }
    
    // Fallback: guardar localmente (simulação)
    const newReview = { 
      ...review, 
      id: Date.now(), 
      date: new Date().toISOString().split('T')[0], 
      approved: true // Auto-aprovado em modo local
    }
    setReviews(prev => [...prev, newReview])
    return { success: true, message: 'Avaliação guardada!' }
  }

  const uploadReviewPhoto = async (file) => {
    // Tentar API primeiro
    if (apiAvailable) {
      try {
        const formData = new FormData()
        formData.append('photo', file)
        const response = await fetch(`${API_BASE}/upload-review-photo`, {
          method: 'POST',
          body: formData
        })
        if (response.ok) {
          const data = await response.json()
          // API retorna apenas o ID - a imagem fica guardada no images.json
          if (data.id) return { id: data.id }
        }
      } catch (e) { console.log('API upload falhou, usando base64') }
    }
    
    // Fallback: converter para base64 (modo local)
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve({ id: reader.result }) // Guardar base64 como "id" para compatibilidade
      reader.readAsDataURL(file)
    })
  }

  const loadAllReviews = async () => {
    if (!authCredentials) return
    try {
      const response = await authFetch(`${API_BASE}/reviews-all`)
      if (response.ok) {
        const data = await response.json()
        setAllReviews(data)
      }
    } catch (error) { console.error('Erro:', error) }
  }

  const approveReview = async (id, approved = true) => {
    if (!authCredentials) return
    try {
      await authFetch(`${API_BASE}/reviews`, { method: 'PUT', body: JSON.stringify({ id, approved }) })
      setAllReviews(prev => prev.map(r => r.id === id ? { ...r, approved } : r))
      if (approved) {
        const review = allReviews.find(r => r.id === id)
        if (review) setReviews(prev => [...prev, { ...review, approved: true }])
      } else {
        setReviews(prev => prev.filter(r => r.id !== id))
      }
    } catch (error) { console.error('Erro:', error) }
  }

  const updateReview = async (id, updates) => {
    if (!authCredentials) return
    try {
      await authFetch(`${API_BASE}/reviews`, { method: 'PUT', body: JSON.stringify({ id, ...updates }) })
      setAllReviews(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r))
      // Update public reviews if this one is approved
      if (updates.approved !== false) {
        setReviews(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r))
      }
    } catch (error) { console.error('Erro:', error) }
  }

  const deleteReview = async (id) => {
    if (!authCredentials) return
    try {
      await authFetch(`${API_BASE}/reviews`, { method: 'DELETE', body: JSON.stringify({ id }) })
      setAllReviews(prev => prev.filter(r => r.id !== id))
      setReviews(prev => prev.filter(r => r.id !== id))
    } catch (error) { console.error('Erro:', error) }
  }

  // === VÍDEOS ===
  const uploadVideo = async (file) => {
    if (!authCredentials) return { error: 'Não autenticado' }
    if (!file) return { error: 'Ficheiro não fornecido' }
    
    try {
      const formData = new FormData()
      formData.append('video', file, file.name)
      
      const response = await fetch('/api/upload-video.php', {
        method: 'POST',
        headers: { 
          'Authorization': 'Basic ' + btoa(`${authCredentials.username}:${authCredentials.password}`)
        },
        body: formData
      })
      const data = await response.json()
      if (response.ok) {
        return data
      } else {
        return { error: data.error || 'Erro desconhecido' }
      }
    } catch (error) { 
      console.error('Erro upload vídeo:', error)
      return { error: error.message }
    }
  }

  const uploadThumbnail = async (file) => {
    if (!authCredentials) return null
    try {
      const formData = new FormData()
      formData.append('thumbnail', file)
      const response = await fetch('/api/upload-thumbnail.php', {
        method: 'POST',
        headers: { 'Authorization': 'Basic ' + btoa(`${authCredentials.username}:${authCredentials.password}`) },
        body: formData
      })
      const data = await response.json()
      if (response.ok) {
        return data
      } else {
        console.error('Erro upload thumbnail:', data)
        return { error: data.error || 'Erro desconhecido' }
      }
    } catch (error) { 
      console.error('Erro upload thumbnail:', error)
      return { error: error.message }
    }
  }

  const addVideo = async (video) => {
    console.log('=== addVideo chamado ===', video)
    if (!authCredentials) return null
    try {
      console.log('A enviar para:', `${API_BASE}/videos-admin`)
      const response = await authFetch(`${API_BASE}/videos-admin`, { 
        method: 'POST', 
        body: JSON.stringify(video) 
      })
      console.log('Response status:', response.status)
      const data = await response.json()
      console.log('Response data:', data)
      if (response.ok && data.video) {
        setVideos(prev => [...prev, data.video])
        return data.video
      } else {
        console.error('Erro ao adicionar vídeo:', data)
        return null
      }
    } catch (error) { 
      console.error('Erro ao adicionar vídeo:', error)
      return null
    }
  }

  const updateVideo = async (id, updates) => {
    if (!authCredentials) return
    try {
      await authFetch(`${API_BASE}/videos-admin`, { 
        method: 'PUT', 
        body: JSON.stringify({ id, ...updates }) 
      })
      setVideos(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v))
    } catch (error) { console.error('Erro:', error) }
  }

  const deleteVideo = async (id) => {
    if (!authCredentials) return
    try {
      await authFetch(`${API_BASE}/videos-admin`, { 
        method: 'DELETE', 
        body: JSON.stringify({ id }) 
      })
      setVideos(prev => prev.filter(v => v.id !== id))
    } catch (error) { console.error('Erro:', error) }
  }

  return (
    <DataContext.Provider value={{
      galleryItems, categories, reviews, allReviews, videos, isLoading, apiAvailable, authCredentials,
      login, logout, uploadImage,
      addGalleryItem, updateGalleryItem, deleteGalleryItem,
      addCategory, updateCategory, deleteCategory,
      submitReview, uploadReviewPhoto, loadAllReviews, approveReview, updateReview, deleteReview,
      uploadVideo, uploadThumbnail, addVideo, updateVideo, deleteVideo,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
