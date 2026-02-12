// Multi-step form JavaScript
let currentStep = 1;
const totalSteps = 3;

// Navigate to next step
function nextStep(step) {
    if (validateStep(step)) {
        currentStep = step + 1;
        updateStepDisplay();
        updateProgressBar();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Navigate to previous step
function prevStep(step) {
    currentStep = step - 1;
    updateStepDisplay();
    updateProgressBar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update step visibility
function updateStepDisplay() {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
}

// Update progress bar
function updateProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    progressBar.setAttribute('aria-valuenow', currentStep);
    
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        const stepNumber = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNumber < currentStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
        }
    });
}

// Validate current step
function validateStep(step) {
    const currentStepElement = document.querySelector(`.step[data-step="${step}"]`);
    const inputs = currentStepElement.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    // Special validation for step 2 (password confirmation)
    if (step === 2) {
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        
        if (password.value !== confirmPassword.value) {
            showError(confirmPassword, 'Passwords do not match');
            isValid = false;
        }
    }

    // Special validation for step 3 (terms checkbox)
    if (step === 3) {
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            showError(terms, 'You must agree to the terms and conditions');
            isValid = false;
        }

        // Check if at least one communication preference is selected
        const communication = document.querySelector('input[name="communication"]:checked');
        if (!communication) {
            const errorDiv = document.getElementById('communicationError');
            errorDiv.textContent = 'Please select a communication preference';
            errorDiv.classList.add('visible');
            isValid = false;
        }
    }

    return isValid;
}

// Validate individual field
function validateField(field) {
    clearError(field);
    
    if (field.hasAttribute('required') && !field.value.trim()) {
        showError(field, 'This field is required');
        return false;
    }
    
    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            showError(field, 'Please enter a valid email address');
            return false;
        }
    }
    
    if (field.hasAttribute('minlength') && field.value.length < field.getAttribute('minlength')) {
        showError(field, `Minimum length is ${field.getAttribute('minlength')} characters`);
        return false;
    }
    
    if (field.hasAttribute('pattern') && field.value && !new RegExp(field.getAttribute('pattern')).test(field.value)) {
        showError(field, 'Please match the requested format');
        return false;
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

// Add real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('multiStepForm');
    const inputs = form.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value) {
                validateField(this);
            }
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                clearError(this);
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateStep(3)) {
            // Show success message
            const successMessage = document.getElementById('successMessage');
            successMessage.classList.add('visible');
            
            // Hide form
            form.style.display = 'none';
            document.querySelector('.progress-bar').style.display = 'none';
            
            // In a real application, you would send the form data to a server here
            console.log('Form submitted successfully!');
            
            // Collect form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            console.log('Form data:', data);
        }
    });
});
