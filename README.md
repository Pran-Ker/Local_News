# Local News Search

A beautifully designed location-based news search application that allows users to discover recent news from any location worldwide.

![Local News Search](https://img.shields.io/badge/Node.js-v14+-green.svg)
![Express](https://img.shields.io/badge/Express-4.18-blue.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

## Features

- **Location-Based Search**: Search for news from any city, state, or country
- **Interactive Location Picker**: Auto-complete location suggestions with geocoding
- **Real-Time News**: Fetches the latest news articles using NewsAPI
- **Beautiful UI/UX**: Modern, gradient-based design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Fast & Efficient**: Debounced search with optimized API calls
- **Rich Article Cards**: Displays article images, titles, descriptions, sources, and publication dates

## Screenshots

The application features:
- A stunning gradient background with glassmorphism effects
- Interactive location search with autocomplete
- Beautiful news cards with hover animations
- Responsive grid layout
- Smooth transitions and loading states

## Tech Stack

**Backend:**
- Node.js
- Express.js
- Axios for API requests
- CORS enabled
- Environment variables with dotenv

**Frontend:**
- Vanilla JavaScript (ES6+)
- Modern CSS3 with animations
- CSS Grid & Flexbox
- Google Fonts (Inter)

**APIs:**
- [NewsAPI](https://newsapi.org/) - For fetching news articles
- [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/) - For geocoding and location search

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A free NewsAPI key (get it from [newsapi.org](https://newsapi.org/))

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Local_News
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit the `.env` file and add your NewsAPI key:
   ```env
   NEWS_API_KEY=your_actual_api_key_here
   PORT=3000
   ```

   **Get your free NewsAPI key:**
   - Visit [https://newsapi.org/](https://newsapi.org/)
   - Click "Get API Key"
   - Sign up for a free account
   - Copy your API key to the `.env` file

4. **Start the server**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Enter a Location**
   - Type a city, state, or country name in the location search box
   - Select from the autocomplete suggestions

2. **Add Keywords (Optional)**
   - Enter specific keywords to narrow down your search
   - For example: "technology", "sports", "business"

3. **Search**
   - Click the "Search News" button
   - Browse through the latest news articles from your selected location

4. **Read Articles**
   - Click "Read More" on any article card to open the full article in a new tab

## API Endpoints

### `GET /api/news`

Fetch news articles for a specific location.

**Query Parameters:**
- `location` (required): The location to search news for
- `query` (optional): Additional keywords to filter news

**Example:**
```
GET /api/news?location=New%20York&query=technology
```

**Response:**
```json
{
  "success": true,
  "totalResults": 50,
  "articles": [
    {
      "title": "Article Title",
      "description": "Article description...",
      "url": "https://...",
      "image": "https://...",
      "source": "Source Name",
      "publishedAt": "2024-01-01T12:00:00Z",
      "author": "Author Name"
    }
  ]
}
```

### `GET /api/geocode`

Get location suggestions based on a search query.

**Query Parameters:**
- `query` (required): The location search query

**Example:**
```
GET /api/geocode?query=London
```

**Response:**
```json
{
  "success": true,
  "locations": [
    {
      "name": "London, Greater London, England, United Kingdom",
      "lat": 51.5074,
      "lon": -0.1278,
      "city": "London",
      "state": "England",
      "country": "United Kingdom"
    }
  ]
}
```

### `GET /api/health`

Check API health status.

**Response:**
```json
{
  "status": "ok",
  "message": "Local News Search API is running",
  "apiKeyConfigured": true
}
```

## Project Structure

```
Local_News/
├── public/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # All CSS styles
│   └── app.js          # Client-side JavaScript
├── server.js           # Express server
├── package.json        # Dependencies and scripts
├── .env.example        # Environment variables template
├── .env                # Your environment variables (not in git)
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Features in Detail

### Location Search
- Real-time autocomplete suggestions
- Geocoding using OpenStreetMap
- Beautiful dropdown with location details
- Displays city, state, and country information

### News Display
- Grid layout with responsive design
- Article cards with images, titles, and descriptions
- Source badges and publication timestamps
- "Time ago" formatting (e.g., "2 hours ago")
- Smooth animations on card hover

### Error Handling
- Graceful error messages
- API key validation
- Network error handling
- Empty results messaging

### Performance
- Debounced search input (300ms delay)
- Optimized API calls
- Efficient DOM updates
- Fast page load times

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Issue: "API upgrade required" error
**Solution:** Add a valid NewsAPI key to your `.env` file

### Issue: No news results
**Solution:**
- Try a more general location (e.g., "United States" instead of a small town)
- Remove or change your keyword search
- Ensure your NewsAPI key is valid

### Issue: Location suggestions not showing
**Solution:**
- Check your internet connection
- Type at least 2 characters
- Try a different location name

### Issue: Server won't start
**Solution:**
- Ensure port 3000 is not already in use
- Check that Node.js is installed: `node --version`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Development

### Running in Development Mode
```bash
npm run dev
```

This uses `nodemon` to automatically restart the server when files change.

### Making Changes
- Frontend files are in the `public/` directory
- Server code is in `server.js`
- Refresh your browser to see frontend changes
- Server changes are auto-reloaded with `npm run dev`

## Deployment

### Deploy to Heroku
```bash
heroku create your-app-name
heroku config:set NEWS_API_KEY=your_api_key
git push heroku main
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Add environment variables in Vercel dashboard

### Deploy to Railway
1. Connect your GitHub repository
2. Add `NEWS_API_KEY` environment variable
3. Deploy automatically on push

## API Rate Limits

**NewsAPI Free Tier:**
- 100 requests per day
- Updates every 15 minutes
- English language articles only

**OpenStreetMap Nominatim:**
- Max 1 request per second
- Fair usage policy applies

For production use, consider upgrading to NewsAPI's paid plan or implementing caching.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [NewsAPI](https://newsapi.org/) for providing the news data
- [OpenStreetMap](https://www.openstreetmap.org/) for geocoding services
- [Google Fonts](https://fonts.google.com/) for the Inter font family

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Built with ❤️ using Node.js and modern web technologies
