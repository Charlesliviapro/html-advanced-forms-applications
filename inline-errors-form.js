// Inline Error Validation Logic
const form = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

// Validation rules
const validators = {
    fullName: (value) => {
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'Name can only contain letters and spaces';
        return '';
    },
    
    email: (value) => {
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
    },
    
    phone: (value) => {
        if (value && !value.match(/^\d{3}-\d{3}-\d{4}$/)) {
            return 'Please use format: 123-456-7890';
        }
        return '';
    },
    
    website: (value) => {
        if (value && !value.match(/^https?:\/\/.+/)) {
            return 'URL must start with http:// or https://';
        }
        return '';
    },
    
    age: (value) => {
        if (!value) return 'Age is required';
        const age = parseInt(value);
        if (age < 18) return 'You must be at least 18 years old';
        if (age > 120) return 'Please enter a valid age';
        return '';
    },
    
    subject: (value) => {
        if (!value) return 'Please select a subject';
        return '';
    },
    
    message: (value) => {
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        if (value.length > 500) return 'Message cannot exceed 500 characters';
        return '';
    },
    
    agree: (checked) => {
        if (!checked) return 'You must agree to the privacy policy';
        return '';
    }
};

// Validate single field
function validateField(field) {
    const fieldName = field.id;
    const errorElement = document.getElementById(`${fieldName}-error`);
    const formGroup = field.closest('.form-group');
    
    let errorMessage = '';
    
    // Get validation function
    if (validators[fieldName]) {
        if (field.type === 'checkbox') {
            errorMessage = validators[fieldName](field.checked);
        } else {
            errorMessage = validators[fieldName](field.value);
        }
    }
    
    // Show/hide error
    if (errorMessage) {
        field.classList.add('error');
        field.classList.remove('success');
        if (formGroup) formGroup.classList.add('has-error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        }
        return false;
    } else {
        field.classList.remove('error');
        if (field.value || field.type === 'checkbox') {
            field.classList.add('success');
        }
        if (formGroup) formGroup.classList.remove('has-error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
        return true;
    }
}

// Real-time validation on blur
document.querySelectorAll('input, select, textarea').forEach(field => {
    // Validate on blur
    field.addEventListener('blur', () => {
        if (field.value || field.type === 'checkbox' || field.tagName === 'SELECT') {
            validateField(field);
        }
    });
    
    // Validate on input for better UX
    field.addEventListener('input', () => {
        const errorElement = document.getElementById(`${field.id}-error`);
        if (errorElement && errorElement.classList.contains('show')) {
            validateField(field);
        }
    });
});

// Character counter for message
const messageField = document.getElementById('message');
const messageCounter = document.getElementById('message-counter');

messageField.addEventListener('input', () => {
    const length = messageField.value.length;
    messageCounter.textContent = `${length} / 500`;
    
    if (length > 500) {
        messageCounter.style.color = '#dc3545';
    } else if (length >= 450) {
        messageCounter.style.color = '#ff9800';
    } else {
        messageCounter.style.color = '#666';
    }
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    
    // Validate all fields
    const fieldsToValidate = ['fullName', 'email', 'phone', 'website', 'age', 'subject', 'message', 'agree'];
    
    fieldsToValidate.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            const isValid = validateField(field);
            if (!isValid) {
                isFormValid = false;
            }
        }
    });
    
    // If form is valid, submit
    if (isFormValid) {
        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Log form data (in real app, would send to server)
        console.log('Form submitted:', data);
        
        // Show success message
        form.style.display = 'none';
        successMessage.style.display = 'block';
    } else {
        // Focus on first error
        const firstError = document.querySelector('.has-error input, .has-error select, .has-error textarea');
        if (firstError) {
            firstError.focus();
        }
    }
});

// Show visual feedback on focus
document.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('focus', () => {
        const formGroup = field.closest('.form-group');
        if (formGroup && !formGroup.classList.contains('has-error')) {
            field.style.borderColor = '#667eea';
        }
    });
    
    field.addEventListener('blur', () => {
        if (!field.classList.contains('error')) {
            field.style.borderColor = '';
        }
    });
});

// Auto-format phone number
const phoneField = document.getElementById('phone');
phoneField.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 3 && value.length <= 6) {
        value = value.slice(0, 3) + '-' + value.slice(3);
    } else if (value.length > 6) {
        value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
    }
    
    e.target.value = value;
});
