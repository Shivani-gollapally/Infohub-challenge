import { useState, useEffect } from 'react'
import { Calculator, RefreshCw, TrendingUp } from 'lucide-react'
import axios from 'axios'
import { API_BASE_URL } from '../config'

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(100)
  const [conversions, setConversions] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchCurrency = async (convertAmount = amount) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`${API_BASE_URL}/api/currency?amount=${convertAmount}`)
      if (response.data.success) {
        setConversions(response.data.data)
      } else {
        setError('Failed to fetch currency data')
      }
    } catch (err) {
      setError('Failed to fetch currency rates. Please try again.')
      console.error('Currency fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAmountChange = (e) => {
    const value = e.target.value
    if (value === '' || (!isNaN(value) && parseFloat(value) >= 0)) {
      setAmount(value === '' ? '' : parseFloat(value))
    }
  }

  const handleConvert = (e) => {
    e.preventDefault()
    if (amount !== '' && amount >= 0) {
      fetchCurrency(amount)
    }
  }

  useEffect(() => {
    fetchCurrency()
  }, [])

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
  ]

  return (
    <div className="glass-card p-8 text-white   animate-fade-in">
      <div className="text-center ">
        <h2 className="text-3xl font-bold mb-2 flex items-center justify-center ">
          <Calculator size={32} />
          <span>Currency Converter</span>
        </h2>
        <p className="text-white/70">Convert Indian Rupees to major currencies</p>
      </div>

      {/* Converter Form */}
      <form onSubmit={handleConvert} className="mb-8">
        <div className="flex space-x-4 items-end">
          {/* <div className="flex-1"> */}
            <label className="block text-white/70 mb-2 ">Amount in INR : </label>
            <input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              min="0"
              step="0.01"
              className=" inputbar w-24 h-70  bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 m-auto"
              placeholder="Enter amount..."
            />
          {/* </div> */}
          <button
            type="submit"
            disabled={loading || amount === '' || amount < 0}
            className="px-6 py-3  convert-btn bg-white text-purple-600 rounded-xl font-semibold hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center space-x-2 "
          >
            {loading ? <RefreshCw size={20} className="animate-spin" /> : <TrendingUp size={20} />}
            <span>Convert</span>
          </button>
        </div>
      </form>

      {/* Results */}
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

      {conversions && !loading && (
        <div className="animate-slide-up">
          <div className="grid grid-cols-3 md:grid-cols-3 gap-4 mb-6">
            {currencies.map((currency) => (
              <div
                key={currency.code}
                className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition-colors"
              >
                <div className="text-2xl mb-2">{currency.flag}</div>
                <div className="text-2xl font-bold mb-1">
                  {currency.symbol}
                  {conversions.conversions[currency.code]}
                </div>
                <div className="text-white/70">{currency.name}</div>
                <div className="text-sm text-white/50 mt-2">
                  1 INR = {currency.symbol}
                  {(conversions.conversions[currency.code] / conversions.baseAmount).toFixed(4)}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center text-white/60 text-sm">
            Last updated: {new Date(conversions.lastUpdated).toLocaleString()}
          </div>
        </div>
      )}

      {/* Info Note */}
      <div className="mt-8 p-4 bg-white/10 rounded-xl text-center">
        <p className="text-white/70 text-sm">
          💡 <strong>Note:</strong> Exchange rates are for demonstration purposes and may not reflect real-time market rates.
        </p>
      </div>
    </div>
  )
}

export default CurrencyConverter