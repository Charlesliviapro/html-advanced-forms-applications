// Search UI JavaScript
const sampleData = [
    {
        id: 1,
        title: "Getting Started with HTML Forms",
        description: "Learn the basics of creating accessible and user-friendly HTML forms with best practices and examples.",
        category: "articles",
        tags: ["html", "forms", "beginner"]
    },
    {
        id: 2,
        title: "Advanced CSS Grid Tutorial",
        description: "Master CSS Grid layout with this comprehensive tutorial covering all properties and practical examples.",
        category: "tutorials",
        tags: ["css", "grid", "layout"]
    },
    {
        id: 3,
        title: "JavaScript Form Validation Guide",
        description: "Complete guide to implementing client-side form validation using vanilla JavaScript and modern APIs.",
        category: "documentation",
        tags: ["javascript", "validation", "forms"]
    },
    {
        id: 4,
        title: "Responsive Design Principles",
        description: "Understanding core principles of responsive web design and mobile-first development approach.",
        category: "articles",
        tags: ["css", "responsive", "design"]
    },
    {
        id: 5,
        title: "Building a Multi-Step Form",
        description: "Step-by-step tutorial on creating accessible multi-step forms with progress indicators and validation.",
        category: "tutorials",
        tags: ["forms", "javascript", "ux"]
    },
    {
        id: 6,
        title: "Accessibility Best Practices",
        description: "Essential accessibility guidelines for building inclusive web applications that work for everyone.",
        category: "documentation",
        tags: ["accessibility", "a11y", "wcag"]
    },
    {
        id: 7,
        title: "Modern JavaScript ES6+ Features",
        description: "Explore modern JavaScript features including arrow functions, destructuring, and async/await.",
        category: "articles",
        tags: ["javascript", "es6", "modern"]
    },
    {
        id: 8,
        title: "File Upload Implementation Tutorial",
        description: "Learn how to implement file uploads with drag-and-drop, progress tracking, and validation.",
        category: "tutorials",
        tags: ["javascript", "forms", "files"]
    },
    {
        id: 9,
        title: "CSS Flexbox Complete Guide",
        description: "Everything you need to know about CSS Flexbox layout model with visual examples and use cases.",
        category: "documentation",
        tags: ["css", "flexbox", "layout"]
    },
    {
        id: 10,
        title: "Web Forms Security Video Course",
        description: "Video series covering form security, XSS prevention, CSRF protection, and input sanitization.",
        category: "videos",
        tags: ["security", "forms", "xss"]
    },
    {
        id: 11,
        title: "React Forms with Formik",
        description: "Building complex forms in React using Formik library for validation and state management.",
        category: "tutorials",
        tags: ["react", "forms", "formik"]
    },
    {
        id: 12,
        title: "Progressive Web Apps Guide",
        description: "Comprehensive guide to building Progressive Web Apps with service workers and offline support.",
        category: "articles",
        tags: ["pwa", "service-workers", "offline"]
    },
    {
        id: 13,
        title: "API Documentation Best Practices",
        description: "How to write clear, comprehensive API documentation that developers will actually use.",
        category: "documentation",
        tags: ["api", "documentation", "best-practices"]
    },
    {
        id: 14,
        title: "CSS Animations and Transitions",
        description: "Creating smooth animations and transitions in CSS for better user experience.",
        category: "tutorials",
        tags: ["css", "animations", "transitions"]
    },
    {
        id: 15,
        title: "TypeScript for Beginners Video",
        description: "Introduction to TypeScript - adding type safety to your JavaScript projects.",
        category: "videos",
        tags: ["typescript", "javascript", "types"]
    }
];

let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-chip');
    
    // Search input handler
    searchInput.addEventListener('input', debounce(function() {
        performSearch(this.value);
    }, 300));
    
    // Filter button handlers
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            // Update current filter
            currentFilter = this.getAttribute('data-filter');
            
            // Re-run search
            performSearch(searchInput.value);
        });
    });
    
    // Show all results initially
    displayResults(sampleData);
});

// Perform search
function performSearch(query) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (!query.trim()) {
        displayResults(sampleData);
        return;
    }
    
    // Filter by search query
    const searchTerm = query.toLowerCase();
    let results = sampleData.filter(item => {
        const titleMatch = item.title.toLowerCase().includes(searchTerm);
        const descriptionMatch = item.description.toLowerCase().includes(searchTerm);
        const tagsMatch = item.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        
        return titleMatch || descriptionMatch || tagsMatch;
    });
    
    // Filter by category if not "all"
    if (currentFilter !== 'all') {
        results = results.filter(item => item.category === currentFilter);
    }
    
    displayResults(results);
}

// Display search results
function displayResults(results) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <p style="color: #666; text-align: center; padding: 20px;">
                No results found. Try adjusting your search or filters.
            </p>
        `;
        return;
    }
    
    const resultHTML = results.map(item => `
        <div class="result-item">
            <div class="result-title">${highlightText(item.title)}</div>
            <div class="result-description">${highlightText(item.description)}</div>
            <div style="margin-top: 8px;">
                <span style="display: inline-block; padding: 3px 8px; background: #e9ecef; border-radius: 3px; font-size: 0.75rem; margin-right: 5px;">
                    ${item.category}
                </span>
                ${item.tags.map(tag => `
                    <span style="display: inline-block; padding: 3px 8px; background: #f8f9fa; border-radius: 3px; font-size: 0.75rem; margin-right: 5px; color: #666;">
                        #${tag}
                    </span>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    resultsContainer.innerHTML = resultHTML;
}

// Highlight search term in text
function highlightText(text) {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        return text;
    }
    
    const regex = new RegExp(`(${escapeRegex(searchTerm)})`, 'gi');
    return text.replace(regex, '<mark style="background: #fff3cd; padding: 2px;">$1</mark>');
}

// Escape special regex characters
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Debounce function to limit search frequency
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
