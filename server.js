const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// News API endpoint
app.get('/api/news', async (req, res) => {
  try {
    const { location, query } = req.query;

    if (!location) {
      return res.status(400).json({ error: 'Location parameter is required' });
    }

    const apiKey = process.env.NEWS_API_KEY || 'demo';

    // Build search query with location
    const searchQuery = query ? `${query} ${location}` : location;

    // Fetch news from NewsAPI
    const newsResponse = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: searchQuery,
        language: 'en',
        sortBy: 'publishedAt',
        pageSize: 50,
        apiKey: apiKey
      }
    });

    // Filter and format results
    const articles = newsResponse.data.articles.map(article => ({
      title: article.title,
      description: article.description,
      content: article.content,
      url: article.url,
      image: article.urlToImage,
      source: article.source.name,
      publishedAt: article.publishedAt,
      author: article.author
    }));

    res.json({
      success: true,
      totalResults: newsResponse.data.totalResults,
      articles: articles
    });

  } catch (error) {
    console.error('Error fetching news:', error.message);

    if (error.response?.status === 426) {
      return res.status(426).json({
        error: 'API upgrade required. Please provide a valid NEWS_API_KEY in .env file',
        message: 'Get your free API key from https://newsapi.org/'
      });
    }

    res.status(500).json({
      error: 'Failed to fetch news',
      message: error.response?.data?.message || error.message
    });
  }
});

// Geocoding endpoint to get location suggestions
app.get('/api/geocode', async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    // Using OpenStreetMap Nominatim for free geocoding
    const response = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: {
        q: query,
        format: 'json',
        limit: 5,
        addressdetails: 1
      },
      headers: {
        'User-Agent': 'LocalNewsSearch/1.0'
      }
    });

    const locations = response.data.map(item => ({
      name: item.display_name,
      lat: parseFloat(item.lat),
      lon: parseFloat(item.lon),
      city: item.address.city || item.address.town || item.address.village,
      state: item.address.state,
      country: item.address.country
    }));

    res.json({ success: true, locations });

  } catch (error) {
    console.error('Error geocoding:', error.message);
    res.status(500).json({ error: 'Failed to geocode location' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Local News Search API is running',
    apiKeyConfigured: !!process.env.NEWS_API_KEY
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📰 News API configured: ${process.env.NEWS_API_KEY ? 'Yes' : 'No (using demo mode)'}`);
  console.log(`\n💡 To use the full API, get your free key from https://newsapi.org/ and add it to .env file`);
});
