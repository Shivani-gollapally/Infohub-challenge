import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Fix CORS - Allow all origins
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());

// Mock quotes data
const motivationalQuotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs"
  }
  // ... rest of your quotes
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'InfoHub API is running!',
    timestamp: new Date().toISOString()
  });
});

// Quote endpoint
app.get('/api/quote', (req, res) => {
  try {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    res.json({
      success: true,
      data: randomQuote
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch quote'
    });
  }
});

// Weather endpoint
app.get('/api/weather', async (req, res) => {
  try {
    const { city = 'London' } = req.query;
    // Mock weather data
    const mockWeather = {
      location: city,
      temperature: Math.round(Math.random() * 30 + 5),
      condition: 'Partly Cloudy',
      icon: '🌤️',
      humidity: Math.round(Math.random() * 100),
      windSpeed: Math.round(Math.random() * 20 + 5)
    };
    res.json({ success: true, data: mockWeather });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch weather data'
    });
  }
});

// Currency endpoint
app.get('/api/currency', async (req, res) => {
  try {
    const { amount = 100 } = req.query;
    const numericAmount = parseFloat(amount);

    const conversions = {
      INR: numericAmount,
      USD: (numericAmount * 0.012).toFixed(2),
      EUR: (numericAmount * 0.011).toFixed(2),
      GBP: (numericAmount * 0.0095).toFixed(2)
    };

    res.json({
      success: true,
      data: {
        baseAmount: numericAmount,
        baseCurrency: 'INR',
        conversions,
        lastUpdated: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to convert currency'
    });
  }
});

export default app;