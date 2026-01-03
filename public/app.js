// Global state
let selectedLocationData = null;
let debounceTimer = null;

// DOM Elements
const locationInput = document.getElementById('locationInput');
const keywordInput = document.getElementById('keywordInput');
const searchBtn = document.getElementById('searchBtn');
const locationSuggestions = document.getElementById('locationSuggestions');
const selectedLocationDiv = document.getElementById('selectedLocation');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const resultsSection = document.getElementById('resultsSection');
const newsGrid = document.getElementById('newsGrid');
const resultsTitle = document.getElementById('resultsTitle');
const resultsCount = document.getElementById('resultsCount');

// API Base URL
const API_BASE = window.location.origin;

// Event Listeners
locationInput.addEventListener('input', handleLocationInput);
locationInput.addEventListener('focus', () => {
    if (locationInput.value.length >= 2) {
        locationSuggestions.classList.add('active');
    }
});

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.location-input-group')) {
        locationSuggestions.classList.remove('active');
    }
});

searchBtn.addEventListener('click', handleSearch);
keywordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Handle location input with debouncing
function handleLocationInput(e) {
    const query = e.target.value.trim();

    if (query.length < 2) {
        locationSuggestions.classList.remove('active');
        locationSuggestions.innerHTML = '';
        return;
    }

    // Debounce API calls
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        fetchLocationSuggestions(query);
    }, 300);
}

// Fetch location suggestions from geocoding API
async function fetchLocationSuggestions(query) {
    try {
        const response = await fetch(`${API_BASE}/api/geocode?query=${encodeURIComponent(query)}`);
        const data = await response.json();

        if (data.success && data.locations.length > 0) {
            displayLocationSuggestions(data.locations);
        } else {
            locationSuggestions.innerHTML = '<div class="suggestion-item"><div class="suggestion-name">No locations found</div></div>';
            locationSuggestions.classList.add('active');
        }
    } catch (error) {
        console.error('Error fetching location suggestions:', error);
    }
}

// Display location suggestions
function displayLocationSuggestions(locations) {
    locationSuggestions.innerHTML = locations.map(location => `
        <div class="suggestion-item" data-location='${JSON.stringify(location)}'>
            <div class="suggestion-name">${location.city || location.name.split(',')[0]}</div>
            <div class="suggestion-details">${location.name}</div>
        </div>
    `).join('');

    // Add click handlers to suggestions
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
            const locationData = JSON.parse(item.getAttribute('data-location'));
            selectLocation(locationData);
        });
    });

    locationSuggestions.classList.add('active');
}

// Select a location
function selectLocation(locationData) {
    selectedLocationData = locationData;
    locationInput.value = locationData.city || locationData.name.split(',')[0];
    locationSuggestions.classList.remove('active');

    // Display selected location badge
    selectedLocationDiv.innerHTML = `
        <div class="location-badge">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S8.62 6.5 10 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
            </svg>
            <span>${locationData.name}</span>
        </div>
    `;
}

// Handle search
async function handleSearch() {
    if (!selectedLocationData && !locationInput.value.trim()) {
        showError('Please select a location', 'Enter a location to search for news');
        return;
    }

    // Use selected location or input value
    const locationQuery = selectedLocationData ?
        (selectedLocationData.city || selectedLocationData.name) :
        locationInput.value.trim();

    const keyword = keywordInput.value.trim();

    // Show loading state
    hideAllStates();
    loadingState.style.display = 'block';
    searchBtn.disabled = true;

    try {
        const params = new URLSearchParams({
            location: locationQuery,
            ...(keyword && { query: keyword })
        });

        const response = await fetch(`${API_BASE}/api/news?${params}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || 'Failed to fetch news');
        }

        if (data.success && data.articles.length > 0) {
            displayResults(data.articles, locationQuery, keyword);
        } else {
            showError('No news found', `No recent news articles found for "${locationQuery}"${keyword ? ` with keyword "${keyword}"` : ''}`);
        }
    } catch (error) {
        console.error('Search error:', error);

        if (error.message.includes('API upgrade required') || error.message.includes('NEWS_API_KEY')) {
            showError(
                'API Key Required',
                'Please add your NewsAPI key to the .env file. Get a free key from newsapi.org'
            );
        } else {
            showError('Search Failed', error.message || 'An error occurred while fetching news');
        }
    } finally {
        searchBtn.disabled = false;
    }
}

// Display search results
function displayResults(articles, location, keyword) {
    hideAllStates();
    resultsSection.style.display = 'block';

    // Update results header
    resultsTitle.textContent = `News from ${location}`;
    resultsCount.textContent = `Found ${articles.length} article${articles.length !== 1 ? 's' : ''}${keyword ? ` matching "${keyword}"` : ''}`;

    // Display articles
    newsGrid.innerHTML = articles.map((article, index) => {
        const publishedDate = new Date(article.publishedAt);
        const timeAgo = getTimeAgo(publishedDate);

        return `
            <div class="news-card" style="animation-delay: ${index * 0.05}s">
                ${article.image ?
                    `<img src="${article.image}" alt="${escapeHtml(article.title)}" class="news-card-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22220%22%3E%3Crect width=%22400%22 height=%22220%22 fill=%22%23667eea%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22sans-serif%22 font-size=%2224%22 fill=%22white%22%3ENo Image%3C/text%3E%3C/svg%3E'">` :
                    `<img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22220%22%3E%3Crect width=%22400%22 height=%22220%22 fill=%22%23667eea%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22sans-serif%22 font-size=%2224%22 fill=%22white%22%3ENo Image%3C/text%3E%3C/svg%3E" alt="No image" class="news-card-image">`
                }
                <div class="news-card-content">
                    <div class="news-card-meta">
                        <span class="news-source">
                            <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 3h14v14H3V3zm2 2v10h10V5H5z" fill="currentColor"/>
                            </svg>
                            ${escapeHtml(article.source)}
                        </span>
                        <span class="news-date">${timeAgo}</span>
                    </div>
                    <h3 class="news-card-title">${escapeHtml(article.title)}</h3>
                    ${article.description ?
                        `<p class="news-card-description">${escapeHtml(article.description)}</p>` :
                        ''
                    }
                    <div class="news-card-footer">
                        ${article.author ?
                            `<span class="news-author">By ${escapeHtml(article.author)}</span>` :
                            '<span></span>'
                        }
                        <a href="${article.url}" target="_blank" rel="noopener noreferrer" class="read-more-btn">
                            Read More
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 3l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Show error state
function showError(title, message) {
    hideAllStates();
    errorState.style.display = 'block';
    document.getElementById('errorTitle').textContent = title;
    document.getElementById('errorMessage').textContent = message;
}

// Hide all states
function hideAllStates() {
    loadingState.style.display = 'none';
    errorState.style.display = 'none';
    resultsSection.style.display = 'none';
}

// Utility: Get time ago string
function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);

    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
            return `${interval} ${unit}${interval !== 1 ? 's' : ''} ago`;
        }
    }

    return 'Just now';
}

// Utility: Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Check API health on load
async function checkApiHealth() {
    try {
        const response = await fetch(`${API_BASE}/api/health`);
        const data = await response.json();

        if (!data.apiKeyConfigured) {
            console.warn('⚠️ NewsAPI key not configured. Please add NEWS_API_KEY to .env file.');
        }
    } catch (error) {
        console.error('Failed to check API health:', error);
    }
}

// Initialize
checkApiHealth();
