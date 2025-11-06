import { useState, useEffect } from 'react'
import { Search, MapPin, Thermometer, Droplets, Wind, RefreshCw } from 'lucide-react'
import axios from 'axios'
 import { API_BASE_URL } from '../config'
const WeatherModule = () => {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [city, setCity] = useState('London')

  const fetchWeather = async (searchCity = city) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`${API_BASE_URL}/api/weather?city=${encodeURIComponent(searchCity)}`)
      if (response.data.success) {
        setWeather(response.data.data)
      } else {
        setError('Failed to fetch weather data')
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      console.error('Weather fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (city.trim()) {
      fetchWeather(city.trim())
    }
  }

  useEffect(() => {
    fetchWeather()
  }, [])

  return (
    <div className="glass-card p-8 text-white max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 flex items-center justify-center space-x-3">
          <Thermometer size={32} />
          <span>Weather Forecast</span>
        </h2>
        <p className="text-white/70">Get real-time weather information for any city</p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className=" search pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="search-btn bg-white text-purple-600 rounded-xl font-semibold hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center space-x-2"
          >
            {loading ? <RefreshCw size={20} className="animate-spin" /> : <Search size={20} />}
            <span>Search</span>
          </button>
        </div>
      </form>

      {/* Weather Display */}
      {loading && (
        <div className="flex items-center justify-center py-12">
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

      {weather && !loading && (
        <div className="animate-slide-up">
          {/* Current Weather */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <MapPin size={24} className="text-white/70" />
              <h3 className="text-2xl font-semibold">{weather.location}</h3>
            </div>
            <div className="text-6xl mb-4">{weather.icon}</div>
            <div className="text-5xl font-bold mb-2">{weather.temperature}°C</div>
            <div className="text-xl text-white/70 capitalize">{weather.condition}</div>
          </div>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <Droplets size={24} className="mx-auto mb-2 text-blue-300" />
              <div className="text-2xl font-bold">{weather.humidity}%</div>
              <div className="text-white/70">Humidity</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <Wind size={24} className="mx-auto mb-2 text-green-300" />
              <div className="text-2xl font-bold">{weather.windSpeed} km/h</div>
              <div className="text-white/70">Wind Speed</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WeatherModule