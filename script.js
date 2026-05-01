document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth Reveal Animation ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));


    // --- Number Counter Animation ---
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.counter');
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // 60fps

                    let current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const metricsSection = document.querySelector('.metrics');
    if (metricsSection) counterObserver.observe(metricsSection);


    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current
            item.classList.toggle('active');
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle (Simple implementation) ---
    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    // const navLinks is not needed here as CSS handles visibility via .navbar.active

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            const navbar = document.querySelector('.navbar');
            navbar.classList.toggle('active');

            // Toggle Icon
            const icon = mobileBtn.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.className = 'ri-close-line';
            } else {
                icon.className = 'ri-menu-3-line';
            }
        });
    }

    // --- 3D Tilt Effect for Hero Image ---
    const heroSection = document.querySelector('.hero');
    const dashboardWrapper = document.querySelector('.dashboard-mockup-wrapper');

    if (heroSection && dashboardWrapper) {
        heroSection.addEventListener('mousemove', (e) => {
            const { offsetWidth: width, offsetHeight: height } = heroSection;
            const { clientX: x, clientY: y } = e;

            // Calculate rotation based on mouse position (max +/- 10 degrees)
            const xRotation = ((y / height) - 0.5) * 20; // Rotate X axis (up/down tilt)
            const yRotation = ((x / width) - 0.5) * -20; // Rotate Y axis (left/right tilt)

            // Apply the transform
            dashboardWrapper.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
        });

        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            dashboardWrapper.style.transform = `perspective(1000px) rotateX(5deg) rotateY(-5deg)`; // Back to default
        });
    }

    // --- Contact Modal Logic ---
    const modal = document.querySelector('#contactModal');
    // We need to select only links/buttons that are meant to trigger modal
    // In HTML we added class 'modal-trigger'
    const modalTriggers = document.querySelectorAll('.modal-trigger');

    // Also include the original 'mobile-menu-btn' if user wanted? No, just the triggers.

    const modalClose = document.querySelector('.modal-close');
    const contactForm = document.querySelector('.contact-form');

    // Function to open modal
    const openModal = (e) => {
        if (e) e.preventDefault();
        if (modal) {
            modal.style.visibility = 'visible'; // Ensure visibility
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent body scroll
        }
    };

    // Function to close modal
    const closeModal = () => {
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                if (!modal.classList.contains('active')) modal.style.visibility = 'hidden';
            }, 300); // Wait for transition
            document.body.style.overflow = '';
        }
    };

    if (modal) {
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', openModal);
        });

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });

        // Form Submit Simulation
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalContent = submitBtn.innerHTML;

                submitBtn.innerHTML = 'Sending... <i class="ri-loader-4-line"></i>';
                submitBtn.disabled = true;

                // Simulate processing time
                setTimeout(() => {
                    // Hide the form and header to show success message "inside" the modal content area
                    const modalContent = document.querySelector('.modal-content');
                    const modalHeader = modalContent.querySelector('.modal-header');
                    const formElements = modalContent.querySelector('form');

                    if (modalHeader) modalHeader.style.display = 'none';
                    if (formElements) formElements.style.display = 'none';

                    // Create Success Message Element
                    const successMessage = document.createElement('div');
                    successMessage.className = 'submission-success';
                    successMessage.innerHTML = `
                        <div style="text-align: center; padding: 2rem 0;">
                            <i class="ri-checkbox-circle-fill" style="font-size: 3.5rem; color: var(--success); margin-bottom: 1rem; display: block;"></i>
                            <h3 style="color: var(--secondary-color); margin-bottom: 0.5rem;">Thank You!</h3>
                            <p style="color: var(--text-muted);">Form Submitted Successfully.<br>Our team will contact you soon.</p>
                        </div>
                    `;
                    modalContent.appendChild(successMessage);

                    // Wait and then close modal
                    setTimeout(() => {
                        closeModal();

                        // Reset everything after modal closes (during fade out)
                        setTimeout(() => {
                            successMessage.remove();
                            if (modalHeader) modalHeader.style.display = 'block';
                            if (formElements) {
                                formElements.style.display = 'block';
                                formElements.reset();
                            }
                            submitBtn.innerHTML = originalContent;
                            submitBtn.disabled = false;
                            submitBtn.style.backgroundColor = '';
                        }, 300);
                    }, 3000); // Show success message for 3 seconds
                }, 1000);
            });
        }
    }

});
