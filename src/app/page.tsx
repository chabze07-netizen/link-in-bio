'use client'

import { useState, useEffect } from 'react'

interface Link {
  id: number
  title: string
  url: string
  icon: string
}

const ICONS = ['🔗', '📺', '🎵', '📸', '🐦', '📧', '💰', '🎮', '📱', '🌐', '☕', '💼']

export default function Home() {
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [links, setLinks] = useState<Link[]>([])
  const [previewMode, setPreviewMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('linkinbio-data')
    if (saved) {
      const data = JSON.parse(saved)
      setName(data.name || '')
      setBio(data.bio || '')
      setLinks(data.links || [])
    }
  }, [])

  const save = () => {
    localStorage.setItem('linkinbio-data', JSON.stringify({ name, bio, links }))
  }

  const addLink = () => {
    setLinks([...links, { id: Date.now(), title: 'New Link', url: 'https://', icon: '🔗' }])
  }

  const updateLink = (id: number, field: string, value: string) => {
    setLinks(links.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const removeLink = (id: number) => {
    setLinks(links.filter(l => l.id !== id))
  }

  useEffect(() => { save() }, [name, bio, links])

  if (previewMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
          <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
            {name ? name[0].toUpperCase() : '👤'}
          </div>
          <h1 className="text-2xl font-bold text-gray-800">{name || 'Your Name'}</h1>
          <p className="text-gray-600 mt-2">{bio || 'Your bio goes here'}</p>
          <div className="mt-6 space-y-3">
            {links.map(link => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                className="block w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-800 font-medium transition-colors"
              >
                {link.icon} {link.title}
              </a>
            ))}
          </div>
          <button onClick={() => setPreviewMode(false)} className="mt-6 text-gray-500 text-sm">
            ← Back to edit
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
          LinkForge
        </h1>
        <p className="text-slate-400 mt-2">Create Your Link in Bio Page</p>
      </header>

      <main className="max-w-2xl mx-auto px-4 pb-8">
        {/* Profile */}
        <div className="bg-slate-800 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-bold mb-4">👤 Profile</h3>
          <div className="space-y-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white"
            />
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Your bio"
              className="w-full h-20 p-3 bg-slate-900 border border-slate-700 rounded-lg text-white resize-none"
            />
          </div>
        </div>

        {/* Links */}
        <div className="bg-slate-800 rounded-2xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-bold">🔗 Links</h3>
            <button onClick={addLink} className="px-4 py-2 bg-purple-600 rounded-lg text-white text-sm">
              + Add Link
            </button>
          </div>
          <div className="space-y-4">
            {links.map(link => (
              <div key={link.id} className="bg-slate-900 p-4 rounded-xl">
                <div className="flex gap-2 mb-2">
                  <select
                    value={link.icon}
                    onChange={(e) => updateLink(link.id, 'icon', e.target.value)}
                    className="p-2 bg-slate-800 rounded-lg text-white text-xl"
                  >
                    {ICONS.map(icon => (
                      <option key={icon} value={icon}>{icon}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={link.title}
                    onChange={(e) => updateLink(link.id, 'title', e.target.value)}
                    placeholder="Link title"
                    className="flex-1 p-2 bg-slate-800 rounded-lg text-white"
                  />
                  <button onClick={() => removeLink(link.id)} className="text-red-400 px-2">✕</button>
                </div>
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                  placeholder="https://..."
                  className="w-full p-2 bg-slate-800 rounded-lg text-white text-sm"
                />
              </div>
            ))}
            {links.length === 0 && (
              <p className="text-slate-500 text-center py-4">No links yet. Click "Add Link" to start.</p>
            )}
          </div>
        </div>

        {/* Preview */}
        <button
          onClick={() => setPreviewMode(true)}
          className="w-full py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-xl font-bold text-white text-lg"
        >
          👁️ Preview Page
        </button>

        <p className="text-center text-slate-500 text-sm mt-4">
          💾 Your data is saved in your browser
        </p>
      </main>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖</p>
      </footer>
    </div>
  )
}
