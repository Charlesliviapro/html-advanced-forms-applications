// Search UI Logic
const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const resultsContainer = document.getElementById('resultsContainer');
const resultsCount = document.getElementById('resultsCount');
const loadingIndicator = document.getElementById('loadingIndicator');
const toggleFilters = document.getElementById('toggleFilters');
const filterGroup = document.getElementById('filterGroup');
const applyFilters = document.getElementById('applyFilters');
const clearFilters = document.getElementById('clearFilters');

// Sample data for demonstration
const sampleData = [
    { id: 1, title: 'Gaming Laptop Pro 15', type: 'product', category: 'products', price: 1299, rating: 4.5, date: '2024-01-15', description: 'High-performance gaming laptop with RTX graphics' },
    { id: 2, title: 'Budget Laptop for Students', type: 'product', category: 'products', price: 499, rating: 4.0, date: '2024-02-01', description: 'Affordable laptop perfect for students and basic tasks' },
    { id: 3, title: 'How to Choose the Right Laptop', type: 'article', category: 'articles', rating: 4.8, date: '2024-01-20', description: 'Complete guide to selecting the perfect laptop for your needs' },
    { id: 4, title: 'JavaScript Tutorial for Beginners', type: 'article', category: 'articles', rating: 4.7, date: '2024-01-10', description: 'Learn JavaScript from scratch with practical examples' },
    { id: 5, title: 'Web Design Best Practices', type: 'article', category: 'articles', rating: 4.6, date: '2024-02-05', description: 'Modern web design principles and techniques' },
    { id: 6, title: 'John Smith - Designer', type: 'user', category: 'users', rating: 4.9, date: '2023-06-15', description: 'Senior UI/UX designer with 10 years of experience' },
    { id: 7, title: 'Sarah Johnson - Developer', type: 'user', category: 'users', rating: 4.8, date: '2023-08-20', description: 'Full-stack developer specializing in React and Node.js' },
    { id: 8, title: 'CSS Grid Layout Tutorial', type: 'video', category: 'videos', rating: 4.7, date: '2024-01-25', description: 'Master CSS Grid with this comprehensive video tutorial' },
    { id: 9, title: 'Python Programming Course', type: 'video', category: 'videos', rating: 4.9, date: '2024-01-05', description: 'Complete Python programming course for all levels' },
    { id: 10, title: 'Ultrabook Premium X1', type: 'product', category: 'products', price: 1899, rating: 4.8, date: '2024-01-30', description: 'Premium ultrabook with stunning display and long battery life' },
];

let currentResults = [];
let searchTimeout;

// Toggle filters visibility
toggleFilters.addEventListener('click', () => {
    const isVisible = filterGroup.style.display !== 'none';
    filterGroup.style.display = isVisible ? 'none' : 'grid';
    toggleFilters.textContent = isVisible ? 'Show Filters' : 'Hide Filters';
    toggleFilters.setAttribute('aria-expanded', !isVisible);
});

// Real-time search with debounce
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        performSearch();
    }, 300);
});

// Search form submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    performSearch();
});

// Apply filters
applyFilters.addEventListener('click', () => {
    performSearch();
});

// Clear filters
clearFilters.addEventListener('click', () => {
    document.getElementById('category').value = '';
    document.getElementById('sortBy').value = 'relevance';
    document.getElementById('dateRange').value = '';
    document.getElementById('priceRange').value = '';
    performSearch();
});

// Perform search
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const category = document.getElementById('category').value;
    const sortBy = document.getElementById('sortBy').value;
    const dateRange = document.getElementById('dateRange').value;
    const priceRange = document.getElementById('priceRange').value;
    
    // Show loading
    loadingIndicator.style.display = 'block';
    resultsContainer.innerHTML = '';
    
    // Simulate API delay
    setTimeout(() => {
        let results = [...sampleData];
        
        // Filter by search query
        if (query) {
            results = results.filter(item => 
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            );
        }
        
        // Filter by category
        if (category) {
            results = results.filter(item => item.category === category);
        }
        
        // Filter by price range
        if (priceRange) {
            results = results.filter(item => {
                if (!item.price) return true;
                if (priceRange === '0-50') return item.price <= 50;
                if (priceRange === '50-100') return item.price > 50 && item.price <= 100;
                if (priceRange === '100-500') return item.price > 100 && item.price <= 500;
                if (priceRange === '500+') return item.price > 500;
                return true;
            });
        }
        
        // Filter by date range
        if (dateRange) {
            const now = new Date();
            results = results.filter(item => {
                const itemDate = new Date(item.date);
                const daysDiff = Math.floor((now - itemDate) / (1000 * 60 * 60 * 24));
                
                if (dateRange === 'today') return daysDiff === 0;
                if (dateRange === 'week') return daysDiff <= 7;
                if (dateRange === 'month') return daysDiff <= 30;
                if (dateRange === 'year') return daysDiff <= 365;
                return true;
            });
        }
        
        // Sort results
        results = sortResults(results, sortBy);
        
        // Store current results
        currentResults = results;
        
        // Hide loading
        loadingIndicator.style.display = 'none';
        
        // Display results
        displayResults(results, query);
    }, 500);
}

// Sort results
function sortResults(results, sortBy) {
    switch (sortBy) {
        case 'date-desc':
            return results.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'date-asc':
            return results.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'rating':
            return results.sort((a, b) => b.rating - a.rating);
        case 'popular':
            return results.sort((a, b) => b.rating - a.rating);
        default:
            return results;
    }
}

// Display results
function displayResults(results, query) {
    resultsCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''}`;
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <p style="font-size: 1.2rem;">No results found</p>
                <p style="margin-top: 10px;">Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = results.map(item => {
        const highlightedTitle = highlightText(item.title, query);
        const highlightedDesc = highlightText(item.description, query);
        
        return `
            <div class="result-item">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                    <h3>${highlightedTitle}</h3>
                    <span style="background: #667eea; color: white; padding: 3px 10px; border-radius: 12px; font-size: 0.85rem;">
                        ${item.type}
                    </span>
                </div>
                <p style="color: #666; margin-bottom: 10px;">${highlightedDesc}</p>
                <div style="display: flex; gap: 15px; align-items: center; font-size: 0.9rem; color: #888;">
                    ${item.price ? `<span>💰 $${item.price}</span>` : ''}
                    <span>⭐ ${item.rating}/5</span>
                    <span>📅 ${formatDate(item.date)}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Highlight matching text
function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark style="background: #fff3cd; padding: 2px;">$1</mark>');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Keyboard navigation
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchInput.value = '';
        performSearch();
    }
});

// Initialize with sample search
window.addEventListener('load', () => {
    // Show a default view
    displayResults([], '');
});
