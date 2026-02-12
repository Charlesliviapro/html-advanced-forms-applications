// Datalist autocomplete form JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('autocompleteForm');
    
    // Add real-time validation to all inputs
    const inputs = form.querySelectorAll('input, textarea');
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
                validateField(this);
            }
        });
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
        }
    });

    // Add visual feedback when user selects from datalist
    inputs.forEach(input => {
        if (input.hasAttribute('list')) {
            input.addEventListener('input', function() {
                const datalistId = this.getAttribute('list');
                const datalist = document.getElementById(datalistId);
                
                if (datalist) {
                    const options = Array.from(datalist.options);
                    const matchedOption = options.find(option => 
                        option.value.toLowerCase() === this.value.toLowerCase()
                    );
                    
                    if (matchedOption) {
                        // Value matches a datalist option
                        this.style.borderColor = '#28a745';
                    } else if (this.value) {
                        // Value doesn't match but has content
                        this.style.borderColor = '#ced4da';
                    }
                }
            });
        }
    });
});

// Validate entire form
function validateForm() {
    const form = document.getElementById('autocompleteForm');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Validate individual field
function validateField(field) {
    clearError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !field.value.trim()) {
        showError(field, 'This field is required');
        return false;
    }
    
    // Check if value is from datalist (optional strict validation)
    // Uncomment the following code if you want to enforce datalist values only
    /*
    if (field.hasAttribute('list') && field.value.trim()) {
        const datalistId = field.getAttribute('list');
        const datalist = document.getElementById(datalistId);
        
        if (datalist) {
            const options = Array.from(datalist.options);
            const isValid = options.some(option => 
                option.value.toLowerCase() === field.value.toLowerCase()
            );
            
            if (!isValid) {
                showError(field, 'Please select a value from the suggestions');
                return false;
            }
        }
    }
    */
    
    return true;
}

// Show error message
function showError(field, message) {
    field.classList.add('error');
    field.style.borderColor = '#dc3545';
    
    const errorId = field.getAttribute('aria-describedby')?.split(' ').find(id => id.includes('Error'));
    const errorDiv = errorId ? document.getElementById(errorId) : null;
    
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('visible');
    }
}

// Clear error message
function clearError(field) {
    field.classList.remove('error');
    field.style.borderColor = '';
    
    const errorId = field.getAttribute('aria-describedby')?.split(' ').find(id => id.includes('Error'));
    const errorDiv = errorId ? document.getElementById(errorId) : null;
    
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.classList.remove('visible');
    }
}

// Reset form
function resetForm() {
    const form = document.getElementById('autocompleteForm');
    form.reset();
    
    // Clear all errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('visible');
        error.textContent = '';
    });
    
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
        field.style.borderColor = '';
    });
    
    // Hide success message if visible
    document.getElementById('successMessage').classList.remove('visible');
    form.style.display = 'block';
}
