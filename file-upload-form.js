// File Upload Logic
const fileInput = document.getElementById('fileInput');
const fileUploadArea = document.getElementById('fileUploadArea');
const filePreview = document.getElementById('filePreview');
const form = document.getElementById('fileUploadForm');
const successMessage = document.getElementById('successMessage');

let uploadedFiles = [];
const MAX_FILES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];

// Click to upload
fileUploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Keyboard accessibility
fileUploadArea.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
    }
});

// File input change
fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

// Drag and drop events
fileUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadArea.classList.add('dragover');
});

fileUploadArea.addEventListener('dragleave', () => {
    fileUploadArea.classList.remove('dragover');
});

fileUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUploadArea.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

// Handle file selection
function handleFiles(files) {
    const fileArray = Array.from(files);
    const fileError = document.getElementById('file-error');
    fileError.textContent = '';
    fileError.classList.remove('show');
    
    // Check total number of files
    if (uploadedFiles.length + fileArray.length > MAX_FILES) {
        showFileError(`You can only upload a maximum of ${MAX_FILES} files`);
        return;
    }
    
    // Validate and add files
    fileArray.forEach(file => {
        // Check file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            showFileError(`${file.name}: Invalid file type. Only images are allowed.`);
            return;
        }
        
        // Check file size
        if (file.size > MAX_FILE_SIZE) {
            showFileError(`${file.name}: File size exceeds 5MB limit.`);
            return;
        }
        
        // Add file to array
        const fileId = Date.now() + Math.random();
        uploadedFiles.push({ id: fileId, file: file });
        
        // Create preview
        createPreview(file, fileId);
    });
}

// Create file preview
function createPreview(file, fileId) {
    const reader = new FileReader();
    
    reader.onload = (e) => {
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';
        previewItem.dataset.fileId = fileId;
        previewItem.setAttribute('role', 'listitem');
        
        previewItem.innerHTML = `
            <img src="${e.target.result}" alt="${file.name}">
            <p style="margin-top: 5px; font-size: 0.85rem; word-break: break-word;">${file.name}</p>
            <p style="color: #666; font-size: 0.75rem;">${formatFileSize(file.size)}</p>
            <button 
                type="button" 
                class="remove-file" 
                aria-label="Remove ${file.name}"
                data-file-id="${fileId}"
            >×</button>
        `;
        
        filePreview.appendChild(previewItem);
        
        // Add remove event listener
        const removeBtn = previewItem.querySelector('.remove-file');
        removeBtn.addEventListener('click', () => removeFile(fileId));
    };
    
    reader.readAsDataURL(file);
}

// Remove file
function removeFile(fileId) {
    // Remove from array
    uploadedFiles = uploadedFiles.filter(f => f.id !== fileId);
    
    // Remove preview
    const previewItem = document.querySelector(`.preview-item[data-file-id="${fileId}"]`);
    if (previewItem) {
        previewItem.remove();
    }
    
    // Reset file input
    fileInput.value = '';
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Show file error
function showFileError(message) {
    const fileError = document.getElementById('file-error');
    fileError.textContent = message;
    fileError.classList.add('show');
}

// Form validation
function validateForm() {
    let isValid = true;
    
    // Validate project name
    const projectName = document.getElementById('projectName');
    const projectNameError = document.getElementById('projectName-error');
    if (!projectName.value.trim()) {
        projectName.classList.add('error');
        projectNameError.textContent = 'Project name is required';
        projectNameError.classList.add('show');
        isValid = false;
    } else {
        projectName.classList.remove('error');
        projectNameError.textContent = '';
        projectNameError.classList.remove('show');
    }
    
    // Validate files
    const fileError = document.getElementById('file-error');
    if (uploadedFiles.length === 0) {
        showFileError('Please upload at least one file');
        isValid = false;
    } else {
        fileError.textContent = '';
        fileError.classList.remove('show');
    }
    
    // Validate terms
    const terms = document.getElementById('terms');
    const termsError = document.getElementById('terms-error');
    if (!terms.checked) {
        termsError.textContent = 'You must confirm you have the right to upload these files';
        termsError.classList.add('show');
        isValid = false;
    } else {
        termsError.textContent = '';
        termsError.classList.remove('show');
    }
    
    return isValid;
}

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Create FormData with files
        const formData = new FormData();
        formData.append('projectName', document.getElementById('projectName').value);
        formData.append('description', document.getElementById('description').value);
        
        uploadedFiles.forEach((fileObj, index) => {
            formData.append(`file${index}`, fileObj.file);
        });
        
        // Log form data (in real app, would send to server)
        console.log('Form submitted with files:', uploadedFiles.map(f => f.file.name));
        
        // Show success message
        form.style.display = 'none';
        successMessage.style.display = 'block';
    }
});

// Real-time validation
document.getElementById('projectName').addEventListener('blur', () => {
    const projectName = document.getElementById('projectName');
    const projectNameError = document.getElementById('projectName-error');
    
    if (!projectName.value.trim()) {
        projectName.classList.add('error');
        projectNameError.textContent = 'Project name is required';
        projectNameError.classList.add('show');
    } else {
        projectName.classList.remove('error');
        projectNameError.textContent = '';
        projectNameError.classList.remove('show');
    }
});
