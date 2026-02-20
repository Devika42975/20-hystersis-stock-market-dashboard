// ==============================
// API CONFIG
// ==============================
const API_KEY = '31HBQN99CZRYJ21Y'; // your real API key
const API_BASE_URL = 'https://www.alphavantage.co/query';

// ==============================
// STATE
// ==============================
const state = {
    currentStock: null,
    watchlist: [],
    chart: null,
    theme: localStorage.getItem('theme') || 'light'
};

// ==============================
// INIT
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    loadWatchlist();
    setupEventListeners();
});

// ==============================
// THEME
// ==============================
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    if (icon) {
        icon.textContent = state.theme === 'light' ? '🌙' : '☀️';
    }
}

// ==============================
// EVENTS
// ==============================
function setupEventListeners() {
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    document.getElementById('searchBtn')?.addEventListener('click', handleSearch);
    document.getElementById('stockSearch')?.addEventListener('keypress', e => {
        if (e.key === 'Enter') handleSearch();
    });
    document.getElementById('addToWatchlist')?.addEventListener('click', addCurrentStockToWatchlist);
    document.getElementById('clearWatchlist')?.addEventListener('click', clearWatchlist);
}

// ==============================
// SEARCH
// ==============================
async function handleSearch() {
    const input = document.getElementById('stockSearch');
    const symbol = input.value.trim().toUpperCase();

    if (!symbol) {
        showError('Please enter a stock symbol');
        return;
    }

    hideError();
    showLoading();

    try {
        const stockData = await fetchStockData(symbol);
        if (stockData.error) throw new Error(stockData.error);

        state.currentStock = stockData;
        displayStockInfo(stockData);
        await displayPriceChart(symbol);
        updateWatchlistButton();

    } catch (err) {
        showError(err.message || 'Failed to fetch stock data');
        hideStockInfo();
    } finally {
        hideLoading();
    }
}

// ==============================
// API CALLS
// ==============================
async function fetchStockData(symbol) {
    const url = `${API_BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data['Note'] || data['Error Message']) {
        return { error: data['Note'] || 'Invalid stock symbol' };
    }

    const q = data['Global Quote'];
    if (!q || !q['01. symbol']) {
        return { error: 'Stock symbol not found' };
    }

    return {
        symbol: q['01. symbol'],
        price: parseFloat(q['05. price']),
        change: parseFloat(q['09. change']),
        changePercent: q['10. change percent'].replace('%', ''),
        dayHigh: parseFloat(q['03. high']),
        dayLow: parseFloat(q['04. low']),
        volume: parseInt(q['06. volume'])
    };
}

async function fetchHistoricalData(symbol) {
    try {
        const url = `${API_BASE_URL}?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`;
        const res = await fetch(url);
        const data = await res.json();

        if (!data['Time Series (Daily)']) return null;

        const series = data['Time Series (Daily)'];
        const dates = Object.keys(series).slice(0, 30).reverse();

        return {
            labels: dates.map(d =>
                new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            ),
            prices: dates.map(d => parseFloat(series[d]['4. close']))
        };
    } catch {
        return null;
    }
}

// ==============================
// UI DISPLAY
// ==============================
function displayStockInfo(stock) {
    document.getElementById('stockSymbol').textContent = stock.symbol;
    document.getElementById('currentPrice').textContent = formatCurrency(stock.price);
    document.getElementById('dayHigh').textContent = formatCurrency(stock.dayHigh);
    document.getElementById('dayLow').textContent = formatCurrency(stock.dayLow);
    document.getElementById('volume').textContent = formatNumber(stock.volume);

    const changeEl = document.getElementById('change');
    const percentEl = document.getElementById('changePercent');

    changeEl.textContent = formatCurrency(stock.change);
    percentEl.textContent = `${stock.changePercent}%`;

    changeEl.className = `detail-value ${stock.change >= 0 ? 'positive' : 'negative'}`;
    percentEl.className = `detail-value ${stock.change >= 0 ? 'positive' : 'negative'}`;

    document.getElementById('stockInfo').classList.remove('hidden');
}

async function displayPriceChart(symbol) {
    const section = document.getElementById('chartSection');
    const canvas = document.getElementById('priceChart');
    const title = section.querySelector('h3');

    if (!section || !canvas) return;

    section.classList.remove('hidden');

    const data = await fetchHistoricalData(symbol);

    if (!data) {
        title.textContent = 'Price History (Unavailable)';
        if (state.chart) state.chart.destroy();
        return;
    }

    title.textContent = 'Price History';

    if (state.chart) state.chart.destroy();

    state.chart = new Chart(canvas.getContext('2d'), {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Closing Price',
                data: data.prices,
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
}

// ==============================
// WATCHLIST
// ==============================
function loadWatchlist() {
    const saved = localStorage.getItem('watchlist');
    if (saved) state.watchlist = JSON.parse(saved);
    renderWatchlist();
}

function saveWatchlist() {
    localStorage.setItem('watchlist', JSON.stringify(state.watchlist));
}

function addCurrentStockToWatchlist() {
    if (!state.currentStock) return;
    if (state.watchlist.some(s => s.symbol === state.currentStock.symbol)) return;

    state.watchlist.push(state.currentStock);
    saveWatchlist();
    renderWatchlist();
    updateWatchlistButton();
}

function removeFromWatchlist(symbol) {
    state.watchlist = state.watchlist.filter(s => s.symbol !== symbol);
    saveWatchlist();
    renderWatchlist();
    updateWatchlistButton();
}

function clearWatchlist() {
    if (!confirm('Clear all watchlist items?')) return;
    state.watchlist = [];
    saveWatchlist();
    renderWatchlist();
}

function renderWatchlist() {
    const container = document.getElementById('watchlistContainer');
    container.innerHTML = '';

    if (state.watchlist.length === 0) {
        container.innerHTML = '<p class="empty-watchlist">No stocks in watchlist</p>';
        return;
    }

    state.watchlist.forEach(stock => {
        const div = document.createElement('div');
        div.className = 'watchlist-item';
        div.innerHTML = `
            <strong>${stock.symbol}</strong>
            <span>${formatCurrency(stock.price)}</span>
            <button onclick="searchStock('${stock.symbol}')">👁️</button>
            <button onclick="removeFromWatchlist('${stock.symbol}')">🗑️</button>
        `;
        container.appendChild(div);
    });
}

function updateWatchlistButton() {
    const btn = document.getElementById('addToWatchlist');
    if (!btn || !state.currentStock) return;

    btn.classList.toggle(
        'active',
        state.watchlist.some(s => s.symbol === state.currentStock.symbol)
    );
}

// ==============================
// UTILITIES
// ==============================
function searchStock(symbol) {
    document.getElementById('stockSearch').value = symbol;
    handleSearch();
}

function formatCurrency(v) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(v);
}

function formatNumber(v) {
    return new Intl.NumberFormat('en-US').format(v);
}

function showError(msg) {
    const el = document.getElementById('errorMessage');
    el.textContent = msg;
    el.classList.add('show');
}

function hideError() {
    document.getElementById('errorMessage').classList.remove('show');
}

function showLoading() {
    const btn = document.getElementById('searchBtn');
    btn.innerHTML = '<span class="loading"></span>';
    btn.disabled = true;
}

function hideLoading() {
    const btn = document.getElementById('searchBtn');
    btn.textContent = 'Search';
    btn.disabled = false;
}

function hideStockInfo() {
    document.getElementById('stockInfo').classList.add('hidden');
    document.getElementById('chartSection').classList.add('hidden');
}

// ==============================
// GLOBAL EXPORTS
// ==============================
window.removeFromWatchlist = removeFromWatchlist;
window.searchStock = searchStock;
