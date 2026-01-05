document.addEventListener('DOMContentLoaded', () => {
    // This script will:
    // 1. Make navigation links scroll smoothly.
    // 2. Handle both waitlist forms and send data to a Google Sheet.
    // 3. Toggle the mobile menu.

    // --- 1. Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu on link click
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // --- 2. Mobile Menu Toggle ---
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- 3. Waitlist Form Handling (Google Sheet) ---
    
    // !!! ⬇️ IMPORTANT: PASTE YOUR GOOGLE SCRIPT URL HERE ⬇️ !!!
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyYpNkppuiSrQlM21MiYrNXiV0ydWmFKyD8fdaIB2WfcmhlHURgA-XqostP9klg2wQ/exec';
    // !!! ⬆️ IMPORTANT: PASTE YOUR GOOGLE SCRIPT URL HERE ⬆️ !!!


    // Helper function to handle form submission
    const handleFormSubmit = (e, form, messageEl, emailInput, button) => {
        e.preventDefault();
        
        if (GOOGLE_SCRIPT_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
            console.error('Google Script URL is not set in script.js');
            messageEl.textContent = 'Form submission is not configured.';
            messageEl.style.color = 'rgb(248 113 113)'; // red-400
            return;
        }

        const formData = new FormData(form);
        const originalButtonText = button.textContent;
        button.disabled = true;
        button.textContent = 'Submitting...';
        messageEl.textContent = ''; 

        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if(data.result === 'success') {
                messageEl.textContent = 'Thanks for joining! We\'ll be in touch.';
                messageEl.style.color = 'rgb(52 211 153)'; // green-400 (Success message)
                emailInput.value = ''; 
            } else {
                throw new Error(data.message || 'Unknown error');
            }
        })
        .catch(error => {
            console.error('Error!', error.message);
            messageEl.textContent = 'Something went wrong. Please try again.';
            messageEl.style.color = 'rgb(248 113 113)'; // red-400 (Error message)
        })
        .finally(() => {
            button.disabled = false;
            button.textContent = originalButtonText;
            setTimeout(() => {
                messageEl.textContent = '';
            }, 5000);
        });
    };

    // Get forms
    const heroForm = document.getElementById('waitlist-form-hero');
    const ctaForm = document.getElementById('waitlist-form-cta');

    // Attach listeners
    if (heroForm) {
        const heroMessage = document.getElementById('form-message-hero');
        const heroEmailInput = document.getElementById('email-hero');
        const heroButton = heroForm.querySelector('button');
        heroForm.addEventListener('submit', (e) => handleFormSubmit(e, heroForm, heroMessage, heroEmailInput, heroButton));
    }
    
    if (ctaForm) {
        const ctaMessage = document.getElementById('form-message-cta');
        const ctaEmailInput = document.getElementById('email-cta');
        const ctaButton = ctaForm.querySelector('button');
        ctaForm.addEventListener('submit', (e) => handleFormSubmit(e, ctaForm, ctaMessage, ctaEmailInput, ctaButton));
    }
    
    // --- 4. FAQ Dropdown Toggle Icons ---
    document.querySelectorAll('details').forEach((detail) => {
        detail.addEventListener('toggle', () => {
            const span = detail.querySelector('summary span');
            if (detail.open) {
                span.classList.add('rotate-45');
            } else {
                span.classList.remove('rotate-45');
            }
        });
    });
});