# Stock Market Dashboard

A modern, responsive stock market dashboard built with HTML, CSS, and JavaScript, featuring real-time stock data, interactive charts, and a watchlist feature.

## Features

- 🔍 **Stock Search**: Search for stocks by company symbol (e.g., AAPL, MSFT, GOOGL)
- 📊 **Real-time Data**: Display current price, day high/low, volume, and change percentage
- 📈 **Price History Chart**: Interactive line chart showing 30-day price history using Chart.js
- ⭐ **Watchlist**: Save stocks to your watchlist with localStorage persistence
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Error Handling**: Comprehensive error handling with user-friendly messages

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An API key from [Alpha Vantage](https://www.alphavantage.co/support/#api-key) (free tier available)

### Setup

1. **Get an API Key**:
   - Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
   - Sign up for a free API key (no credit card required)
   - Free tier: 5 API calls per minute, 500 calls per day

2. **Configure the API Key**:
   - Open `app.js`
   - Find the line: `const API_KEY = 'demo';`
   - Replace `'demo'` with your API key: `const API_KEY = 'YOUR_API_KEY_HERE';`

3. **Open the Dashboard**:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   - Navigate to `http://localhost:8000` in your browser

## Usage

1. **Search for a Stock**:
   - Enter a stock symbol in the search box (e.g., AAPL for Apple)
   - Click "Search" or press Enter
   - View current price, day high/low, volume, and price change

2. **View Price History**:
   - After searching, a chart automatically displays the last 30 days of price data
   - Hover over the chart to see detailed price information

3. **Add to Watchlist**:
   - Click the star (⭐) button next to the stock symbol
   - The stock will be saved to your watchlist
   - Watchlist persists across browser sessions

4. **Manage Watchlist**:
   - View all saved stocks in the watchlist section
   - Click the eye icon (👁️) to view details of a watchlist item
   - Click the trash icon (🗑️) to remove a stock from the watchlist
   - Click "Clear All" to remove all stocks at once

5. **Toggle Dark Mode**:
   - Click the moon/sun icon in the header
   - Your preference is saved automatically

## Project Structure

```
stock-market-dashboard/
├── index.html      # Main HTML structure
├── styles.css      # All styling and theme definitions
├── app.js          # JavaScript logic and API integration
└── README.md       # This file
```

## API Information

This dashboard uses the **Alpha Vantage API**:
- **Base URL**: `https://www.alphavantage.co/query`
- **Endpoints Used**:
  - `GLOBAL_QUOTE`: Real-time stock quotes
  - `TIME_SERIES_DAILY`: Historical daily price data

### Rate Limits (Free Tier)
- 5 API calls per minute
- 500 API calls per day

**Note**: If you exceed the rate limit, you'll see an error message. Wait a minute before trying again.

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and animations
- **JavaScript (ES6+)**: Modular code with async/await
- **Chart.js**: Interactive charting library
- **Alpha Vantage API**: Stock market data

## Features in Detail

### Modular JavaScript
- Separated concerns: API functions, display functions, watchlist management
- Clean, maintainable code structure
- Error handling throughout

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface

### Dark Mode
- Smooth theme transitions
- Persistent theme preference
- Accessible color contrasts

### Watchlist Persistence
- Uses localStorage API
- Automatically loads on page refresh
- Updates prices when available

## Troubleshooting

**"API rate limit exceeded" error**:
- You've made too many requests. Wait 1 minute and try again.
- Consider upgrading to a premium API key for higher limits.

**Stock not found**:
- Verify the stock symbol is correct (e.g., AAPL not APPLE)
- Some symbols may not be available in the free tier

**Chart not displaying**:
- Check browser console for errors
- Ensure Chart.js CDN is loading correctly
- Historical data may not be available for some stocks

**Watchlist not saving**:
- Check if localStorage is enabled in your browser
- Try clearing browser cache and reloading

## Future Enhancements

Potential features to add:
- Multiple chart types (candlestick, bar charts)
- Price alerts/notifications
- Portfolio tracking
- News integration
- More detailed company information
- Export watchlist data

## License

This project is open source and available for educational purposes.

## Credits

- Stock data provided by [Alpha Vantage](https://www.alphavantage.co/)
- Charts powered by [Chart.js](https://www.chartjs.org/)
