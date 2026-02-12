// Inline error messages form JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const messageTextarea = document.getElementById('message');
    const messageCounter = document.getElementById('messageCounter');

    // Character counter for message textarea
    messageTextarea.addEventListener('input', function() {
        const length = this.value.length;
        const maxLength = this.getAttribute('maxlength');
        messageCounter.textContent = `${length} / ${maxLength} characters`;
        
        // Validate in real-time
        if (this.classList.contains('error') || length > 0) {
            validateField(this);
        }
    });

    // Add real-time validation to all inputs
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        // Validate on blur
        input.addEventListener('blur', function() {
            if (this.value || this.hasAttribute('required')) {
                validateField(this);
            }
        });
        
        // Clear error on input
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                // Validate in real-time when there's an error
                validateField(this);
            }
        });

        // For select elements, validate on change
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', function() {
                validateField(this);
            });
        }

        // For checkboxes and radios, validate on change
        if (input.type === 'checkbox' || input.type === 'radio') {
            input.addEventListener('change', function() {
                validateField(this);
            });
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Show success message
            const successMessage = document.getElementById('successMessage');
            successMessage.classList.add('visible');
            
            // Hide form
            form.style.display = 'none';
            
            // In a real application, you would send the form data to a server here
            console.log('Form submitted successfully!');
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            console.log('Form data:', data);
        } else {
            // Focus on first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.focus();
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
});

// Validate entire form
function validateForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    // Special validation for radio buttons
    const urgencyRadios = document.querySelectorAll('input[name="urgency"]');
    const urgencyChecked = Array.from(urgencyRadios).some(radio => radio.checked);
    if (!urgencyChecked) {
        const errorDiv = document.getElementById('urgencyError');
        errorDiv.textContent = 'Please select an urgency level';
        errorDiv.classList.add('visible');
        isValid = false;
    }
    
    // Special validation for consent checkbox
    const consent = document.getElementById('consent');
    if (!consent.checked) {
        showError(consent, 'You must consent to data processing to continue');
        isValid = false;
    }
    
    return isValid;
}

// Validate individual field
function validateField(field) {
    // Skip validation for optional unchecked checkboxes
    if (field.type === 'checkbox' && !field.hasAttribute('required') && !field.checked) {
        clearError(field);
        return true;
    }
    
    // Skip validation for optional radio buttons
    if (field.type === 'radio' && !field.hasAttribute('required')) {
        return true;
    }
    
    clearError(field);
    
    // Required field validation
    if (field.hasAttribute('required')) {
        if (field.type === 'checkbox') {
            if (!field.checked) {
                showError(field, 'This field is required');
                return false;
            }
        } else if (field.type === 'radio') {
            const radioGroup = document.querySelectorAll(`input[name="${field.name}"]`);
            const isChecked = Array.from(radioGroup).some(radio => radio.checked);
            if (!isChecked) {
                const errorDiv = document.getElementById(field.name + 'Error');
                if (errorDiv) {
                    errorDiv.textContent = 'Please select an option';
                    errorDiv.classList.add('visible');
                }
                return false;
            } else {
                const errorDiv = document.getElementById(field.name + 'Error');
                if (errorDiv) {
                    errorDiv.classList.remove('visible');
                }
                return true;
            }
        } else if (!field.value.trim()) {
            showError(field, 'This field is required');
            return false;
        }
    }
    
    // Skip further validation if field is empty and not required
    if (!field.value.trim() && !field.hasAttribute('required')) {
        return true;
    }
    
    // Email validation
    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            showError(field, 'Please enter a valid email address (e.g., user@example.com)');
            return false;
        }
    }
    
    // URL validation
    if (field.type === 'url' && field.value) {
        try {
            new URL(field.value);
        } catch (e) {
            showError(field, 'Please enter a valid URL (e.g., https://example.com)');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && field.value) {
        if (field.hasAttribute('pattern')) {
            const pattern = new RegExp(field.getAttribute('pattern'));
            if (!pattern.test(field.value)) {
                showError(field, 'Please enter a valid phone number');
                return false;
            }
        }
    }
    
    // Minimum length validation
    if (field.hasAttribute('minlength') && field.value.length > 0) {
        const minLength = parseInt(field.getAttribute('minlength'));
        if (field.value.length < minLength) {
            showError(field, `Minimum length is ${minLength} characters (current: ${field.value.length})`);
            return false;
        }
    }
    
    // Maximum length validation
    if (field.hasAttribute('maxlength') && field.value.length > 0) {
        const maxLength = parseInt(field.getAttribute('maxlength'));
        if (field.value.length > maxLength) {
            showError(field, `Maximum length is ${maxLength} characters (current: ${field.value.length})`);
            return false;
        }
    }
    
    // Pattern validation
    if (field.hasAttribute('pattern') && field.value && field.type !== 'tel') {
        const pattern = new RegExp(field.getAttribute('pattern'));
        if (!pattern.test(field.value)) {
            showError(field, 'Please match the requested format');
            return false;
        }
    }
    
    return true;
}

// Show error message
function showError(field, message) {
    field.classList.add('error');
    const errorId = field.getAttribute('aria-describedby')?.split(' ')[0] || field.id + 'Error';
    const errorDiv = document.getElementById(errorId);
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('visible');
        // Announce error to screen readers
        errorDiv.setAttribute('aria-live', 'polite');
    }
}

// Clear error message
function clearError(field) {
    field.classList.remove('error');
    const errorId = field.getAttribute('aria-describedby')?.split(' ')[0] || field.id + 'Error';
    const errorDiv = document.getElementById(errorId);
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.classList.remove('visible');
    }
}

// Reset form
function resetForm() {
    const form = document.getElementById('contactForm');
    form.reset();
    
    // Reset character counter
    const messageCounter = document.getElementById('messageCounter');
    messageCounter.textContent = '0 / 500 characters';
    
    // Clear all errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('visible');
        error.textContent = '';
    });
    
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
    });
    
    // Hide success message if visible
    document.getElementById('successMessage').classList.remove('visible');
    form.style.display = 'block';
}
