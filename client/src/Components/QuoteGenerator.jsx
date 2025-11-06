import { useState, useEffect } from 'react'
import { Quote, RefreshCw, Share2, Copy, Heart, Twitter, Bookmark } from 'lucide-react'
import axios from 'axios'

const QuoteGenerator = () => {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [history, setHistory] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('quoteFavorites')
    const savedHistory = localStorage.getItem('quoteHistory')
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites))
    if (savedHistory) setHistory(JSON.parse(savedHistory))
  }, [])

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('quoteFavorites', JSON.stringify(favorites))
  }, [favorites])

  // Save history to localStorage whenever history changes
  useEffect(() => {
    localStorage.setItem('quoteHistory', JSON.stringify(history))
  }, [history])

  const fetchQuote = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get('/api/quote')
      if (response.data.success) {
        const newQuote = response.data.data
        setQuote(newQuote)
        
        // Add to history
        setHistory(prev => {
          const filtered = prev.filter(q => q.text !== newQuote.text)
          return [newQuote, ...filtered.slice(0, 9)] // Keep last 10 quotes
        })
      } else {
        setError('Failed to fetch quote')
      }
    } catch (err) {
      setError('Failed to fetch motivational quote. Please try again.')
      console.error('Quote fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async () => {
    if (quote) {
      const text = `"${quote.text}" - ${quote.author}`
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error('Failed to copy text:', err)
      }
    }
  }

  const shareOnTwitter = () => {
    if (quote) {
      const text = encodeURIComponent(`"${quote.text}" - ${quote.author}`)
      const url = `https://twitter.com/intent/tweet?text=${text}`
      window.open(url, '_blank', 'width=600,height=400')
    }
  }

  const toggleFavorite = () => {
    if (quote) {
      if (favorites.some(fav => fav.text === quote.text)) {
        // Remove from favorites
        setFavorites(prev => prev.filter(fav => fav.text !== quote.text))
      } else {
        // Add to favorites
        setFavorites(prev => [...prev, quote])
      }
    }
  }

  const isFavorite = quote && favorites.some(fav => fav.text === quote.text)

  const loadQuoteFromHistory = (historicalQuote) => {
    setQuote(historicalQuote)
    setShowFavorites(false)
  }

  const loadQuoteFromFavorites = (favoriteQuote) => {
    setQuote(favoriteQuote)
    setShowFavorites(true)
  }

  const clearFavorites = () => {
    setFavorites([])
  }

  const clearHistory = () => {
    setHistory([])
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="min-h-screen text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center space-x-4">
            <Quote size={48} className="text-yellow-300" />
            <span>Motivational Quotes</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Discover inspiring quotes to brighten your day and fuel your motivation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Quote Section */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 rounded-2xl">
              {/* Controls */}
              <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowFavorites(false)}
                    className={`px-4 py-2 rounded-xl transition-all ${
                      !showFavorites 
                        ? 'bg-indigo text-purple-600' 
                        : 'bg-indigo/10 text-white hover:bg-white/20'
                    }`}
                  >
                    New Quote
                  </button>
                  <button
                    onClick={() => setShowFavorites(true)}
                    className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
                      showFavorites 
                        ? 'bg-white text-purple-600' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Heart size={18} fill={showFavorites ? "currentColor" : "none"} />
                    <span>Favorites ({favorites.length})</span>
                  </button>
                </div>

                <button
                  onClick={fetchQuote}
                  disabled={loading}
                  className="px-6 py-2 bg-white text-purple-600 rounded-xl font-semibold hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center space-x-2"
                >
                  {loading ? (
                    <RefreshCw size={20} className="animate-spin" />
                  ) : (
                    <RefreshCw size={20} />
                  )}
                  <span className='bg-indigo-200'>New Quote</span>
                </button>
              </div>

              {/* Quote Display */}
              {loading && (
                <div className="flex items-center justify-center py-16">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                </div>
              )}

              {error && (
                <div className="text-center py-8">
                  <div className="text-red-300 bg-red-500/20 border border-red-500/30 rounded-xl p-4">
                    {error}
                  </div>
                </div>
              )}

              {quote && !loading && !showFavorites && (
                <div className="animate-slide-up">
                  <div className="text-center space-y-6">
                    <div className="text-6xl opacity-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      "
                    </div>
                    
                    <div className="relative z-10">
                      <p className="text-2xl md:text-3xl leading-relaxed font-light italic mb-6">
                        "{quote.text}"
                      </p>
                      
                      <div className="border-t border-white/20 pt-4">
                        <p className="text-xl font-semibold text-white/80">
                          — {quote.author}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-center space-x-4 pt-6">
                      <button
                        onClick={toggleFavorite}
                        className={`p-3 rounded-xl transition-all ${
                          isFavorite 
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                            : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                        }`}
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Heart 
                          size={20} 
                          fill={isFavorite ? "currentColor" : "none"} 
                        />
                      </button>

                      <button
                        onClick={copyToClipboard}
                        className="p-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors border border-white/20"
                        title="Copy to clipboard"
                      >
                        {copied ? (
                          <span className="text-green-300">✓</span>
                        ) : (
                          <Copy size={20} />
                        )}
                      </button>

                      <button
                        onClick={shareOnTwitter}
                        className="p-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors border border-white/20"
                        title="Share on Twitter"
                      >
                        <Twitter size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Favorites View */}
              {showFavorites && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-semibold">Your Favorite Quotes</h3>
                    {favorites.length > 0 && (
                      <button
                        onClick={clearFavorites}
                        className="px-4 py-2 text-red-300 bg-red-500/20 rounded-xl hover:bg-red-500/30 transition-colors text-sm"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {favorites.length === 0 ? (
                    <div className="text-center py-12">
                      <Heart size={48} className="mx-auto mb-4 text-white/30" />
                      <p className="text-white/60 text-lg">No favorite quotes yet</p>
                      <p className="text-white/40">Click the heart icon to save quotes you love</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {favorites.map((favQuote, index) => (
                        <div
                          key={index}
                          className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                          onClick={() => loadQuoteFromFavorites(favQuote)}
                        >
                          <p className="text-lg italic mb-3">"{favQuote.text}"</p>
                          <p className="text-white/70 text-right">— {favQuote.author}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* History Section */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold flex items-center space-x-2">
                  <Bookmark size={20} />
                  <span>Recent Quotes</span>
                </h3>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-white/50 hover:text-white/70 text-sm transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <p className="text-white/40 text-center py-4">No recent quotes</p>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {history.map((historicalQuote, index) => (
                    <div
                      key={index}
                      className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                      onClick={() => loadQuoteFromHistory(historicalQuote)}
                    >
                      <p className="text-sm italic line-clamp-2 mb-2">"{historicalQuote.text}"</p>
                      <p className="text-white/60 text-xs text-right">— {historicalQuote.author}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Stats Section */}
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">Your Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Favorites Saved</span>
                  <span className="font-semibold text-yellow-300">{favorites.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Quotes Viewed</span>
                  <span className="font-semibold text-green-300">{history.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Current Streak</span>
                  <span className="font-semibold text-blue-300">1 day</span>
                </div>
              </div>
            </div>

            {/* Tips Section */}
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">💡 Tips</h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li> Click the heart to save favorite quotes</li>
                <li> Share inspiring quotes with friends</li>
                <li> Copy quotes to use in your projects</li>
                <li> Browse your history for past quotes</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Featured Quotes Grid */}
        {!showFavorites && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-center text-white/70 mb-30">Featured Categories</h2>
            <div className=" features">
              {[
                { emoji: '💪', category: 'Motivation', color: 'from-orange-500 to-red-500' },
                { emoji: '🌟', category: 'Success', color: 'from-yellow-500 to-orange-500' },
                { emoji: '💡', category: 'Wisdom', color: 'from-blue-500 to-purple-500' },
                { emoji: '❤️', category: 'Life', color: 'from-pink-500 to-rose-500' },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${item.color} feature-card  p-6 text-center cursor-pointer transform hover:scale-105 transition-all duration-300 `}
                >
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <h3 className="font-semibold text-lg">{item.category}</h3>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default QuoteGenerator