document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. ENTRANCE ANIMATIONS (Intersection Observer)
       ========================================== */
    const initEntranceAnimations = () => {
        const fadeElements = document.querySelectorAll('.fade-in, .scroll-fade');
        
        const observerOptions = {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appeared');
                    observer.unobserve(entry.target); // Trigger once
                }
            });
        }, observerOptions);

        fadeElements.forEach(element => {
            observer.observe(element);
        });

        // Trigger hero animations quickly on load
        setTimeout(() => {
            const heroFades = document.querySelectorAll('.hero .fade-in');
            heroFades.forEach(el => el.classList.add('appeared'));
        }, 100);
    };

    /* ==========================================
       2. MOBILE DRAWER NAVIGATION MENU
       ========================================== */
    const initMobileMenu = () => {
        const mobileToggle = document.querySelector('.mobile-toggle');
        const mobileDrawer = document.querySelector('.mobile-drawer');
        const drawerLinks = document.querySelectorAll('.mobile-link, .mobile-actions a');

        const toggleMenu = () => {
            mobileToggle.classList.toggle('active');
            mobileDrawer.classList.toggle('active');
            
            // Prevent background scrolling when menu is open
            if (mobileDrawer.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        };

        mobileToggle.addEventListener('click', toggleMenu);

        drawerLinks.forEach(link => {
            link.addEventListener('click', () => {
                // If it's an anchor link on the same page, close the drawer
                if (link.getAttribute('href').startsWith('#')) {
                    toggleMenu();
                }
            });
        });
    };

    /* ==========================================
       3. INTERACTIVE MULTI-STEP BOOKING WIZARD
       ========================================== */
    const initBookingWizard = () => {
        const form = document.getElementById('booking-form');
        if (!form) return;

        const steps = form.querySelectorAll('.form-step');
        const stepTrackerItems = document.querySelectorAll('.step-tracker .step');
        const btnNext = form.querySelector('.btn-next');
        const btnPrev = form.querySelector('.btn-prev');

        let currentStep = 1;

        const updateWizardUI = () => {
            // Update step container visibility
            steps.forEach(step => {
                if (parseInt(step.dataset.step) === currentStep) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });

            // Update step tracker state
            stepTrackerItems.forEach(tracker => {
                const stepNum = parseInt(tracker.dataset.step);
                tracker.classList.remove('active', 'completed');
                
                if (stepNum === currentStep) {
                    tracker.classList.add('active');
                } else if (stepNum < currentStep) {
                    tracker.classList.add('completed');
                }
            });
        };

        // Validate current step fields
        const validateStep = (stepNumber) => {
            if (stepNumber === 1) {
                // Service type radio must be selected (one is checked by default)
                const selectedService = form.querySelector('input[name="service_type"]:checked');
                const urgency = form.querySelector('select[name="urgency"]').value;
                return !!selectedService && !!urgency;
            }
            if (stepNumber === 2) {
                const name = form.querySelector('#first_name').value.trim();
                const phone = form.querySelector('#phone').value.trim();
                const address = form.querySelector('#address').value.trim();
                
                let isValid = true;

                // Simple validation feedback styling
                [
                    { field: form.querySelector('#first_name'), valid: name.length > 1 },
                    { field: form.querySelector('#phone'), valid: phone.length > 7 },
                    { field: form.querySelector('#address'), valid: address.length > 5 }
                ].forEach(({ field, valid }) => {
                    if (!valid) {
                        field.style.borderColor = 'rgba(239, 68, 68, 0.5)'; // red tint
                        isValid = false;
                    } else {
                        field.style.borderColor = ''; // reset
                    }
                });

                return isValid;
            }
            return true;
        };

        // Event listener for Next Button
        btnNext.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep = 2;
                updateWizardUI();
            }
        });

        // Event listener for Back Button
        btnPrev.addEventListener('click', () => {
            currentStep = 1;
            updateWizardUI();
        });

        // Form Submit handler
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!validateStep(currentStep)) return;

            // Retrieve form values
            const serviceType = form.querySelector('input[name="service_type"]:checked').value;
            const urgency = form.querySelector('select[name="urgency"]').value;
            const name = form.querySelector('#first_name').value;
            const phone = form.querySelector('#phone').value;
            const address = form.querySelector('#address').value;
            
            // Format labels for confirmation screen
            let urgencyLabel = "Flexible booking";
            if (urgency === "immediate") urgencyLabel = "🚨 Emergency Dispatch (45 mins)";
            else if (urgency === "today") urgencyLabel = "⚡ Same-Day Service";

            let plumberLabel = "Local On-Call Plumber";
            if (serviceType === "blocked_drain") plumberLabel = "Drain Specialist (CCTV Jetter)";
            else if (serviceType === "hot_water") plumberLabel = "Gas & Hot Water Specialist";
            
            // Generate arbitrary dispatch details to wow client
            const randomRef = 'GSG-' + Math.floor(10000 + Math.random() * 90000);

            // Populate Success screen placeholders
            document.getElementById('summary-urgency').textContent = urgencyLabel;
            document.getElementById('summary-plumber').textContent = plumberLabel;
            document.getElementById('summary-ref').textContent = randomRef;
            document.getElementById('summary-phone').textContent = phone;

            // Go to step 3 (Success)
            currentStep = 3;
            updateWizardUI();

            // Track standard simulated conversion event
            console.log(`Conversion Captured! Reference: ${randomRef}. Client: ${name}, Urgency: ${urgency}`);
        });

        // Reset inputs visual border state on input
        form.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = '';
            });
        });
    };

    /* ==========================================
       4. FAQ ACCORDION TRANSITIONS
       ========================================== */
    const initAccordion = () => {
        const accordionTriggers = document.querySelectorAll('.accordion-trigger');

        accordionTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const item = trigger.parentElement;
                const isActive = item.classList.contains('active');

                // Close all accordion items first
                document.querySelectorAll('.accordion-item').forEach(el => {
                    el.classList.remove('active');
                });

                // Toggle selected
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    };

    /* ==========================================
       5. SMOOTH SCROLL ANCHOR NAVIGATION
       ========================================== */
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // Initialize all components
    initEntranceAnimations();
    initMobileMenu();
    initBookingWizard();
    initAccordion();
    initSmoothScroll();
});
