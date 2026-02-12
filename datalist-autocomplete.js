// Datalist Autocomplete Logic
const form = document.getElementById('autocompleteForm');
const successMessage = document.getElementById('successMessage');
const submittedData = document.getElementById('submittedData');

// Validation
function validateForm() {
    let isValid = true;
    
    // Validate country
    const country = document.getElementById('country');
    const countryError = document.getElementById('country-error');
    if (!country.value.trim()) {
        country.classList.add('error');
        countryError.textContent = 'Country is required';
        countryError.classList.add('show');
        isValid = false;
    } else {
        country.classList.remove('error');
        country.classList.add('success');
        countryError.textContent = '';
        countryError.classList.remove('show');
    }
    
    // Validate city
    const city = document.getElementById('city');
    const cityError = document.getElementById('city-error');
    if (!city.value.trim()) {
        city.classList.add('error');
        cityError.textContent = 'City is required';
        cityError.classList.add('show');
        isValid = false;
    } else {
        city.classList.remove('error');
        city.classList.add('success');
        cityError.textContent = '';
        cityError.classList.remove('show');
    }
    
    return isValid;
}

// Real-time validation
document.querySelectorAll('input[required]').forEach(input => {
    input.addEventListener('blur', () => {
        const errorElement = document.getElementById(`${input.id}-error`);
        if (!input.value.trim()) {
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = `${input.id.charAt(0).toUpperCase() + input.id.slice(1)} is required`;
                errorElement.classList.add('show');
            }
        } else {
            input.classList.remove('error');
            input.classList.add('success');
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.classList.remove('show');
            }
        }
    });
});

// Visual feedback on input
document.querySelectorAll('input[list]').forEach(input => {
    input.addEventListener('input', () => {
        // Show success state when user types
        if (input.value.trim()) {
            input.classList.remove('error');
            input.classList.add('success');
        }
    });
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Filter out empty values
        const filteredData = Object.entries(data)
            .filter(([key, value]) => value.trim())
            .reduce((obj, [key, value]) => {
                obj[key] = value;
                return obj;
            }, {});
        
        // Display submitted data
        const dataHTML = Object.entries(filteredData)
            .map(([key, value]) => {
                const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
                return `<p><strong>${label}:</strong> ${value}</p>`;
            })
            .join('');
        
        submittedData.innerHTML = dataHTML;
        
        // Log form data
        console.log('Form submitted:', filteredData);
        
        // Show success message
        form.style.display = 'none';
        successMessage.style.display = 'block';
    }
});

// Enhanced functionality: Show matching count
document.querySelectorAll('input[list]').forEach(input => {
    const datalistId = input.getAttribute('list');
    const datalist = document.getElementById(datalistId);
    
    if (datalist) {
        input.addEventListener('input', () => {
            const value = input.value.toLowerCase();
            const options = datalist.querySelectorAll('option');
            let matchCount = 0;
            
            options.forEach(option => {
                if (option.value.toLowerCase().includes(value)) {
                    matchCount++;
                }
            });
            
            // Could display match count if desired
            // console.log(`${matchCount} matches for ${input.id}`);
        });
    }
});

// Enhanced: Color preview for color input
const colorInput = document.getElementById('color');
if (colorInput) {
    const colorPreview = document.createElement('div');
    colorPreview.style.cssText = `
        width: 30px;
        height: 30px;
        border: 2px solid #e1e8ed;
        border-radius: 4px;
        display: inline-block;
        margin-left: 10px;
        vertical-align: middle;
        transition: background-color 0.3s ease;
    `;
    colorInput.parentNode.insertBefore(colorPreview, colorInput.nextSibling);
    
    colorInput.addEventListener('input', () => {
        const color = colorInput.value;
        // Check if it's a valid hex color or named color
        if (/^#[0-9A-F]{6}$/i.test(color)) {
            colorPreview.style.backgroundColor = color;
        } else {
            // Try as a named color
            colorPreview.style.backgroundColor = color;
        }
    });
}

// Enhanced: Email autocomplete
const emailInput = document.getElementById('email');
if (emailInput) {
    let originalValue = '';
    
    emailInput.addEventListener('input', (e) => {
        const value = e.target.value;
        
        // If user is typing the local part (before @)
        if (!value.includes('@') && originalValue.length < value.length) {
            originalValue = value;
        }
        
        // If user selects a domain suggestion
        if (value.includes('@')) {
            originalValue = value.split('@')[0];
        }
    });
    
    emailInput.addEventListener('keydown', (e) => {
        // When user types @, show suggestions
        if (e.key === '@' && emailInput.value && !emailInput.value.includes('@')) {
            originalValue = emailInput.value;
        }
    });
}

// Accessibility: Announce when autocomplete suggestions are available
document.querySelectorAll('input[list]').forEach(input => {
    input.addEventListener('focus', () => {
        const helpId = input.getAttribute('aria-describedby');
        if (helpId) {
            const helpText = document.getElementById(helpId.split(' ')[1]);
            if (helpText) {
                // Ensure help text is visible and announced
                helpText.setAttribute('role', 'status');
                helpText.setAttribute('aria-live', 'polite');
            }
        }
    });
});

// Show initial help for better UX
window.addEventListener('load', () => {
    const firstInput = document.getElementById('country');
    if (firstInput) {
        firstInput.focus();
    }
});
