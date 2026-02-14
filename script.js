/* ============================================
   INDUSTRIAL FASTENERS WEBSITE - JAVASCRIPT
   ============================================ */

// ============ MOBILE MENU TOGGLE ============
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu on hamburger click
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (hamburger && !hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// ============ CONTACT FORM HANDLING ============
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const responseDiv = document.getElementById('form-response');

            // Validate form
            if (!validateContactForm(formData)) {
                showFormResponse('Please fill in all required fields correctly.', 'error', responseDiv);
                return;
            }

            // Show success message (replace with actual email service integration)
            showFormResponse('Thank you for your message! We will contact you within 24 hours.', 'success', responseDiv);

            // Reset form
            contactForm.reset();

            // Log form data to console (for development)
            console.log('Form Data Submitted:');
            for (let [key, value] of formData) {
                console.log(`${key}: ${value}`);
            }

            // Here you would typically send data to a backend service
            // Example: sendFormData(formData);
        });
    }

    function validateContactForm(formData) {
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        const subject = formData.get('subject');

        // Check required fields
        if (!name || !email || !message || !subject) {
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return false;
        }

        return true;
    }

    function showFormResponse(message, type, responseDiv) {
        responseDiv.textContent = message;
        responseDiv.classList.add(type);
        responseDiv.classList.remove(type === 'success' ? 'error' : 'success');

        // Auto-hide success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                responseDiv.classList.remove('success');
                responseDiv.textContent = '';
            }, 5000);
        }
    }
});

// ============ NEWSLETTER FORM HANDLING ============
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;

            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNewsletterMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Show success message
            showNewsletterMessage('Thank you for subscribing!', 'success');

            // Reset form
            newsletterForm.reset();

            // Log to console (for development)
            console.log(`Newsletter subscription: ${email}`);

            // Here you would send to your email service
            // Example: subscribeNewsletter(email);
        });
    }

    function showNewsletterMessage(message, type) {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.textContent = message;
        messageEl.style.color = type === 'success' ? '#28a745' : '#dc3545';
        messageEl.style.marginTop = '1rem';
        messageEl.style.padding = '0.75rem';
        messageEl.style.backgroundColor = type === 'success' ? 'rgba(40, 167, 69, 0.1)' : 'rgba(220, 53, 69, 0.1)';
        messageEl.style.borderRadius = '4px';
        messageEl.style.fontSize = '0.95rem';

        const form = document.getElementById('newsletterForm');
        const existingMessage = form.nextElementSibling;

        if (existingMessage && existingMessage.style.color) {
            existingMessage.remove();
        }

        form.insertAdjacentElement('afterend', messageEl);

        // Remove message after 3 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
});

// ============ SMOOTH SCROLL BEHAVIOR ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ============ ACTIVE NAV LINK HIGHLIGHTING ============
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// ============ SCROLL ANIMATION FOR ELEMENTS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all product cards and feature items
document.addEventListener('DOMContentLoaded', function() {
    const elementsToObserve = document.querySelectorAll(
        '.product-card, .feature, .badge, .category-card, .stat-card, .team-member'
    );

    elementsToObserve.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// ============ FILE UPLOAD VALIDATION ============
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('file-upload');

    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const files = e.target.files;
            const maxFileSize = 10 * 1024 * 1024; // 10MB
            const allowedExtensions = ['pdf', 'doc', 'docx', 'dwg', 'jpg', 'jpeg', 'png', 'xlsx'];

            let totalSize = 0;
            let isValid = true;

            for (let file of files) {
                totalSize += file.size;

                // Check file size
                if (file.size > maxFileSize) {
                    isValid = false;
                    alert(`File ${file.name} exceeds 10MB limit.`);
                    break;
                }

                // Check file extension
                const extension = file.name.split('.').pop().toLowerCase();
                if (!allowedExtensions.includes(extension)) {
                    isValid = false;
                    alert(`File type .${extension} is not allowed.`);
                    break;
                }
            }

            // Check total size
            if (totalSize > maxFileSize) {
                isValid = false;
                alert('Total file size exceeds 10MB limit.');
                fileInput.value = '';
            }

            if (!isValid) {
                fileInput.value = '';
            }
        });
    }
});

// ============ FORM INPUT VALIDATION (REAL-TIME) ============
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const emailInput = contactForm.querySelector('input[type="email"]');
        const phoneInput = contactForm.querySelector('input[type="tel"]');

        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (this.value && !emailRegex.test(this.value)) {
                    this.style.borderColor = '#dc3545';
                    this.title = 'Please enter a valid email address';
                } else {
                    this.style.borderColor = '#ddd';
                    this.title = '';
                }
            });
        }

        if (phoneInput) {
            phoneInput.addEventListener('blur', function() {
                if (this.value) {
                    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                    if (!phoneRegex.test(this.value)) {
                        this.style.borderColor = '#dc3545';
                        this.title = 'Please enter a valid phone number';
                    } else {
                        this.style.borderColor = '#ddd';
                        this.title = '';
                    }
                }
            });
        }
    }
});

// ============ SCROLL TO TOP BUTTON ============
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.id = 'scrollToTop';
    scrollButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: #0056A7;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
    `;
    document.body.appendChild(scrollButton);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollButton.style.display = 'flex';
        } else {
            scrollButton.style.display = 'none';
        }
    });

    // Scroll to top on button click
    scrollButton.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hover effects
    scrollButton.addEventListener('mouseover', function() {
        this.style.backgroundColor = '#003d7a';
        this.style.transform = 'scale(1.1)';
    });

    scrollButton.addEventListener('mouseout', function() {
        this.style.backgroundColor = '#0056A7';
        this.style.transform = 'scale(1)';
    });
});

// ============ PERFORMANCE: LAZY LOADING FOR IMAGES ============
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============ ANALYTICS & TRACKING (Placeholder) ============
// Replace with your actual analytics service (Google Analytics, etc.)
function trackEvent(category, action, label = '') {
    console.log(`Event Tracked: ${category} > ${action} > ${label}`);
    // Example:
    // if (window.gtag) {
    //     gtag('event', action, {
    //         'event_category': category,
    //         'event_label': label
    //     });
    // }
}

// Track button clicks
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-primary-large');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.textContent.trim();
            trackEvent('CTA', 'button_click', text);
        });
    });
});

// ============ PRINT STYLES (for quote requests) ============
window.addEventListener('beforeprint', function() {
    // Hide navigation and footer when printing
    document.querySelector('.sticky-header').style.display = 'none';
    document.querySelector('.footer').style.display = 'none';
});

window.addEventListener('afterprint', function() {
    // Show elements again after printing
    document.querySelector('.sticky-header').style.display = 'block';
    document.querySelector('.footer').style.display = 'block';
});

// ============ UTILITY FUNCTIONS ============

// Format phone number
function formatPhoneNumber(phoneNumber) {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phoneNumber;
}

// Validate URL
function isValidURL(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Debounce function for scroll/resize events
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Log page view
console.log(`Page loaded: ${window.location.pathname}`);
