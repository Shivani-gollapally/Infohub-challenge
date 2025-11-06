import { useState, useEffect } from 'react'
import { Cloud, Calculator, Quote, RefreshCw } from 'lucide-react'
import axios from 'axios'
import{ API_BASE_URL } from '../config'

const Dashboard = () => {
  const [weather, setWeather] = useState(null)
  const [quote, setQuote] = useState(null)
  const [currency, setCurrency] = useState(null)
  const [loading, setLoading] = useState({ weather: true, quote: true, currency: true })

  const fetchWeather = async () => {
    try {
      setLoading(prev => ({ ...prev, weather: true }))
      const response = await axios.get(`${API_BASE_URL}/api/weather?city=London`)
      if (response.data.success) {
        setWeather(response.data.data)
      }
    } catch (error) {
      console.error('Error fetching weather:', error)
    } finally {
      setLoading(prev => ({ ...prev, weather: false }))
    }
  }

  const fetchQuote = async () => {
    try {
      setLoading(prev => ({ ...prev, quote: true }))
      const response = await axios.get(`${API_BASE_URL}/api/quote`)
      if (response.data.success) {
        setQuote(response.data.data)
      }
    } catch (error) {
      console.error('Error fetching quote:', error)
    } finally {
      setLoading(prev => ({ ...prev, quote: false }))
    }
  }

  const fetchCurrency = async () => {
    try {
      setLoading(prev => ({ ...prev, currency: true }))
      const response = await axios.get(`${API_BASE_URL}/api/currency?amount=100`)
      if (response.data.success) {
        setCurrency(response.data.data)
      }
    } catch (error) {
      console.error('Error fetching currency:', error)
    } finally {
      setLoading(prev => ({ ...prev, currency: false }))
    }
  }

  const refreshAll = () => {
    fetchWeather()
    fetchQuote()
    fetchCurrency()
  }

  useEffect(() => {
    fetchWeather()
    fetchQuote()
    fetchCurrency()
  }, [])

  return (
    <div className="space-y-6">
      {/* Quick Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Weather Card */}
        <div className="glass-card p-6 text-white animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Cloud size={20} />
              <span>Current Weather</span>
            </h3>
            <button
              onClick={fetchWeather}
              disabled={loading.weather}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <RefreshCw size={16} className={loading.weather ? 'animate-spin' : ''} />
            </button>
          </div>
          {loading.weather ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          ) : weather ? (
            <div className="text-center">
              <div className="text-4xl mb-2">{weather.icon}</div>
              <div className="text-2xl font-bold">{weather.temperature}°C</div>
              <div className="text-white/80">{weather.condition}</div>
              <div className="text-sm text-white/60 mt-2">{weather.location}</div>
            </div>
          ) : (
            <div className="text-center py-4 text-white/60">Failed to load weather</div>
          )}
        </div>

        {/* Currency Card */}
        <div className="glass-card p-6 text-white animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Calculator size={20} />
              <span>Currency</span>
            </h3>
            <button
              onClick={fetchCurrency}
              disabled={loading.currency}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <RefreshCw size={16} className={loading.currency ? 'animate-spin' : ''} />
            </button>
          </div>
          {loading.currency ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          ) : currency ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>USD:</span>
                <span className="font-semibold">${currency.conversions.USD}</span>
              </div>
              <div className="flex justify-between">
                <span>EUR:</span>
                <span className="font-semibold">€{currency.conversions.EUR}</span>
              </div>
              <div className="flex justify-between">
                <span>GBP:</span>
                <span className="font-semibold">£{currency.conversions.GBP}</span>
              </div>
              <div className="text-xs text-white/60 text-center mt-2">
                Based on {currency.baseAmount} INR
              </div>
            </div>
          ) : (
            <div className="text-center py-4 text-white/60">Failed to load currency</div>
          )}
        </div>

        {/* Quote Card */}
        <div className="glass-card p-6 text-white animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Quote size={20} />
              <span>Daily Quote</span>
            </h3>
            <button
              onClick={fetchQuote}
              disabled={loading.quote}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <RefreshCw size={16} className={loading.quote ? 'animate-spin' : ''} />
            </button>
          </div>
          {loading.quote ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          ) : quote ? (
            <div className="text-center">
              <p className="text-lg italic mb-4">"{quote.text}"</p>
              <p className="text-white/80">— {quote.author}</p>
            </div>
          ) : (
            <div className="text-center py-4 text-white/60">Failed to load quote</div>
          )}
        </div>
      </div>

      {/* Refresh All Button */}
      <div className="text-center">
        <button
          onClick={refreshAll}
          disabled={Object.values(loading).some(Boolean)}
          className="glass-card text-white px-8 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 mx-auto"
        >
          <RefreshCw size={20} className={Object.values(loading).some(Boolean) ? 'animate-spin' : ''} />
          <span>Refresh All</span>
        </button>
      </div>
    </div>
  )
}

export default Dashboard