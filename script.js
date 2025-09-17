document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('survey-form');
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const recommend = document.querySelector('input[name="recommend"]:checked');
        
        if (!name || !email || !recommend) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // If using Netlify Forms, remove preventDefault and let form submit naturally
        // For demo purposes, we'll show a success message
        alert('Thank you for your feedback! Your survey has been submitted to Simeon Tech School.');
        
        // Reset form
        form.reset();
    });

    // Add interactive effects to form elements
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Real-time email validation
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('input', function() {
        const email = this.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email && !emailRegex.test(email)) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
    });

    // Character counter for textarea
    const textarea = document.getElementById('comments');
    const maxLength = 500;
    
    // Create character counter element
    const counter = document.createElement('div');
    counter.style.cssText = 'font-size: 0.8em; color: #666; text-align: right; margin-top: 5px;';
    counter.textContent = `0/${maxLength} characters`;
    textarea.parentElement.appendChild(counter);
    
    textarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        counter.textContent = `${currentLength}/${maxLength} characters`;
        
        if (currentLength > maxLength * 0.9) {
            counter.style.color = '#e74c3c';
        } else {
            counter.style.color = '#666';
        }
        
        if (currentLength > maxLength) {
            this.value = this.value.substring(0, maxLength);
            counter.textContent = `${maxLength}/${maxLength} characters`;
        }
    });

    // Form progress indicator
    function updateProgress() {
        const requiredFields = document.querySelectorAll('input[required], select[required]');
        const radioGroups = document.querySelectorAll('input[type="radio"][required]');
        
        let completed = 0;
        let total = requiredFields.length;
        
        // Check regular required fields
        requiredFields.forEach(field => {
            if (field.type !== 'radio' && field.value.trim()) {
                completed++;
            }
        });
        
        // Check radio groups (count each group as one)
        const radioGroupNames = [...new Set(Array.from(radioGroups).map(r => r.name))];
        radioGroupNames.forEach(groupName => {
            if (document.querySelector(`input[name="${groupName}"]:checked`)) {
                completed++;
            }
        });
        
        const progress = (completed / total) * 100;
        console.log(`Form completion: ${Math.round(progress)}%`);
    }
    
    // Add progress tracking to all form fields
    inputs.forEach(input => {
        input.addEventListener('change', updateProgress);
        input.addEventListener('input', updateProgress);
    });
});