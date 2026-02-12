// File upload form JavaScript
const uploadedFiles = [];
const maxFileSize = 10 * 1024 * 1024; // 10MB in bytes
const allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png'];

document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('fileUpload');
    const fileUploadWrapper = document.getElementById('fileUploadWrapper');
    const form = document.getElementById('fileUploadForm');

    // File input change handler
    fileInput.addEventListener('change', function(e) {
        handleFiles(e.target.files);
    });

    // Drag and drop handlers
    fileUploadWrapper.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.add('drag-over');
    });

    fileUploadWrapper.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.remove('drag-over');
    });

    fileUploadWrapper.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        handleFiles(files);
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
            
            // In a real application, you would upload files to a server here
            console.log('Form submitted successfully!');
            console.log('Uploaded files:', uploadedFiles);
            
            const formData = new FormData(form);
            console.log('Form data:', Object.fromEntries(formData.entries()));
        }
    });

    // Add real-time validation
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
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
});

// Handle file selection
function handleFiles(files) {
    const fileArray = Array.from(files);
    const fileUploadError = document.getElementById('fileUploadError');
    
    fileArray.forEach(file => {
        // Validate file
        const validation = validateFile(file);
        
        if (!validation.valid) {
            showError(document.getElementById('fileUpload'), validation.message);
            return;
        }
        
        // Check if file already added
        const isDuplicate = uploadedFiles.some(f => f.name === file.name && f.size === file.size);
        if (isDuplicate) {
            showError(document.getElementById('fileUpload'), `File "${file.name}" is already added`);
            return;
        }
        
        // Add file to list
        uploadedFiles.push(file);
        clearError(document.getElementById('fileUpload'));
    });
    
    // Update file list display
    updateFileList();
}

// Validate file
function validateFile(file) {
    // Check file size
    if (file.size > maxFileSize) {
        return {
            valid: false,
            message: `File "${file.name}" exceeds the maximum size of 10MB`
        };
    }
    
    // Check file extension
    const extension = file.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(extension)) {
        return {
            valid: false,
            message: `File type ".${extension}" is not allowed`
        };
    }
    
    return { valid: true };
}

// Update file list display
function updateFileList() {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '';
    
    if (uploadedFiles.length === 0) {
        return;
    }
    
    uploadedFiles.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.setAttribute('role', 'listitem');
        
        const fileName = document.createElement('span');
        fileName.className = 'file-name';
        fileName.textContent = file.name;
        fileName.title = file.name;
        
        const fileSize = document.createElement('span');
        fileSize.className = 'file-size';
        fileSize.textContent = formatFileSize(file.size);
        
        const removeButton = document.createElement('button');
        removeButton.className = 'remove-file';
        removeButton.textContent = 'Remove';
        removeButton.type = 'button';
        removeButton.setAttribute('aria-label', `Remove ${file.name}`);
        removeButton.onclick = () => removeFile(index);
        
        fileItem.appendChild(fileName);
        fileItem.appendChild(fileSize);
        fileItem.appendChild(removeButton);
        fileList.appendChild(fileItem);
    });
}

// Remove file from list
function removeFile(index) {
    uploadedFiles.splice(index, 1);
    updateFileList();
    
    // Clear file input
    const fileInput = document.getElementById('fileUpload');
    fileInput.value = '';
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Validate form
function validateForm() {
    const form = document.getElementById('fileUploadForm');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    // Check if at least one file is uploaded
    if (uploadedFiles.length === 0) {
        showError(document.getElementById('fileUpload'), 'Please upload at least one file');
        isValid = false;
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

// Reset form
function resetForm() {
    const form = document.getElementById('fileUploadForm');
    form.reset();
    uploadedFiles.length = 0;
    updateFileList();
    
    // Clear all errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('visible');
        error.textContent = '';
    });
    
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
    });
}
