// Multi-Step Form Logic
let currentStep = 1;
const totalSteps = 3;

// Get elements
const steps = document.querySelectorAll('.step');
const stepItems = document.querySelectorAll('.step-item');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const form = document.getElementById('multiStepForm');
const successMessage = document.getElementById('successMessage');

// Show specific step
function showStep(stepNumber) {
    steps.forEach(step => {
        step.classList.remove('active');
    });
    
    const currentStepElement = document.querySelector(`.step[data-step="${stepNumber}"]`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    // Update step indicator
    stepItems.forEach((item, index) => {
        item.classList.remove('active', 'completed');
        const itemStep = index + 1;
        if (itemStep === stepNumber) {
            item.classList.add('active');
        } else if (itemStep < stepNumber) {
            item.classList.add('completed');
        }
    });
    
    // Update button visibility
    prevBtn.style.display = stepNumber === 1 ? 'none' : 'inline-block';
    nextBtn.style.display = stepNumber === totalSteps ? 'none' : 'inline-block';
    submitBtn.style.display = stepNumber === totalSteps ? 'inline-block' : 'none';
}

// Validate current step
function validateStep(stepNumber) {
    const currentStepElement = document.querySelector(`.step[data-step="${stepNumber}"]`);
    const inputs = currentStepElement.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        const errorElement = document.getElementById(`${input.id}-error`);
        
        // Clear previous errors
        if (formGroup) {
            formGroup.classList.remove('has-error');
        }
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
        input.classList.remove('error', 'success');
        
        // Validate required fields
        if (input.hasAttribute('required') && !input.value.trim()) {
            isValid = false;
            showError(input, 'This field is required');
        }
        // Validate email
        else if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
            isValid = false;
            showError(input, 'Please enter a valid email address');
        }
        // Validate phone
        else if (input.id === 'phone' && input.value && !input.value.match(/^\d{3}-\d{3}-\d{4}$/)) {
            isValid = false;
            showError(input, 'Please use format: 123-456-7890');
        }
        // Validate password match
        else if (input.id === 'confirmPassword' && input.value) {
            const password = document.getElementById('password').value;
            if (input.value !== password) {
                isValid = false;
                showError(input, 'Passwords do not match');
            }
        }
        // Validate password length
        else if ((input.id === 'password' || input.id === 'confirmPassword') && input.value && input.value.length < 8) {
            isValid = false;
            showError(input, 'Password must be at least 8 characters');
        }
        // Validate username length
        else if (input.id === 'username' && input.value && input.value.length < 4) {
            isValid = false;
            showError(input, 'Username must be at least 4 characters');
        }
        // Validate terms checkbox
        else if (input.id === 'terms' && input.type === 'checkbox' && !input.checked) {
            isValid = false;
            showError(input, 'You must agree to the terms and conditions');
        }
        else if (input.value) {
            input.classList.add('success');
        }
    });
    
    return isValid;
}

// Show error message
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorElement = document.getElementById(`${input.id}-error`);
    
    input.classList.add('error');
    if (formGroup) {
        formGroup.classList.add('has-error');
    }
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// Validate email format
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Next button click
nextBtn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
        if (currentStep < totalSteps) {
            currentStep++;
            showStep(currentStep);
        }
    }
});

// Previous button click
prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateStep(currentStep)) {
        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Log form data (in real app, would send to server)
        console.log('Form submitted:', data);
        
        // Show success message
        form.style.display = 'none';
        document.querySelector('.form-navigation').style.display = 'none';
        successMessage.style.display = 'block';
    }
});

// Real-time validation for better UX
document.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => {
        const stepElement = input.closest('.step');
        if (stepElement) {
            const stepNumber = parseInt(stepElement.dataset.step);
            if (stepNumber === currentStep) {
                validateStep(currentStep);
            }
        }
    });
});

// Initialize
showStep(currentStep);
