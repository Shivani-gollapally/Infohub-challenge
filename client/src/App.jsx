import { useState } from 'react'
import { Cloud, Calculator, Quote, Home } from 'lucide-react'
import WeatherModule from './Components/WeatherModule'
import CurrencyConverter from './Components/CurrencyConverter'
import QuoteGenerator from './Components/QuoteGenerator'
import Dashboard from './Components/Dashboard'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'weather', name: 'Weather', icon: Cloud },
    { id: 'currency', name: 'Currency', icon: Calculator },
    { id: 'quotes', name: 'Quotes', icon: Quote },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
      {/* Header */}
      <header className="relative z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
              InfoHub
            </h1>
            <p className="text-xl text-white/90 mb-8 animate-slide-up">
              All your essential utilities in one beautiful dashboard
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-8">
        {/* Navigation Tabs */}
        <div className="flex justify-center gap-30 mb-8">
          <div className="glass-card p-2 flex justify-evenly space-x-2 rounded-2xl">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex  items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 dash-btn ${
                    activeTab === tab.id
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-semibold">{tab.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-6xl  mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'weather' && <WeatherModule />}
          {activeTab === 'currency' && <CurrencyConverter />}
          {activeTab === 'quotes' && <QuoteGenerator />}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-white/70 bg-cyan-500">
        <p >@infohub-2025</p>
      </footer>
    </div>
  )
}

export default App