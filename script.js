/* ==========================================================================
   Lavanya K - Portfolio Interactive Logic
   Features: Header scroll states, Active navigation highlights, Mobile overlay,
             Hover mouse glows, Tech Stack filter, Scroll reveals, Popup Modals,
             and validated Contact Form submission.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Header Scroll state & Active Links
       ========================================== */
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky Header blur update
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Navigation link mapping
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial invocation on page load

    /* ==========================================
       2. Mobile Navigation Menu Overlay
       ========================================== */
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        mobileNavToggle.classList.toggle('open');
        mobileMenuOverlay.classList.toggle('open');
        document.body.style.overflow = mobileMenuOverlay.classList.contains('open') ? 'hidden' : '';
    };

    mobileNavToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close mobile menu when a navigation item is clicked
            mobileNavToggle.classList.remove('open');
            mobileMenuOverlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    /* ==========================================
       3. Premium Mouse Card Glow Tracking
       ========================================== */
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    /* ==========================================
       4. Interactive Tech Matrix Category Filter
       ========================================== */
    const filterButtons = document.querySelectorAll('.matrix-filter');
    const techBadges = document.querySelectorAll('.tech-badge');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Set active class on filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            techBadges.forEach(badge => {
                const category = badge.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    badge.classList.remove('dimmed', 'highlighted');
                } else if (category === filterValue) {
                    badge.classList.remove('dimmed');
                    badge.classList.add('highlighted');
                } else {
                    badge.classList.add('dimmed');
                    badge.classList.remove('highlighted');
                }
            });
        });
    });

    /* ==========================================
       5. Scroll Reveal Intersection Observer
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Track timeline progress if current element is the work section
                if (entry.target.classList.contains('experience-section')) {
                    animateTimelineLine();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Animate work experience timeline indicator height
    const animateTimelineLine = () => {
        const timelineProgress = document.querySelector('.timeline-progress');
        if (timelineProgress) {
            timelineProgress.style.height = '100%';
        }
    };

    /* ==========================================
       6. Architecture Documentation Popup Modals
       ========================================== */
    const docButtons = document.querySelectorAll('.doc-btn');
    const modalOverlay = document.getElementById('doc-modal');
    const modalContent = document.getElementById('modal-content-area');
    const modalClose = document.querySelector('.modal-close');

    // Architecture schemas mapped per project card
    const projectDocs = {
        'project-1': `
            <h3 class="modal-title">Nursing Allocation Management System</h3>
            <p class="modal-text"><strong>Core Architecture:</strong> Full-Stack ReactJS web application, Node.js and Express.js REST API backend, with a relational MySQL database layer.</p>
            
            <h4 class="modal-section-title">System Execution Sequence</h4>
            <ul class="modal-list">
                <li><strong>Client Frontend:</strong> Dynamic SPA designed in ReactJS handles UI states, form submissions, and routes requests to the API.</li>
                <li><strong>Authentication Filter:</strong> Middleware intercepts requests and decodes JWT tokens. Evaluates credentials to restrict leave processing and scheduling actions.</li>
                <li><strong>RESTful API Layer (Express):</strong> Handles transactional endpoints for shifts, workloads, and staff directories.</li>
                <li><strong>Relational DB Transaction:</strong> Relies on MySQL pooled connections to write allocations and log changes safely, preventing resource overlaps.</li>
            </ul>

            <h4 class="modal-section-title">MySQL Relational Schema</h4>
            <ul class="modal-list">
                <li><code>Nurses:</code> ID (PK), Name, Contact, Shift_Preference_ID (FK), Active_Status</li>
                <li><code>Shifts:</code> ID (PK), Type (Day/Night), Start_Time, End_Time, Staff_Required</li>
                <li><code>Allocations:</code> ID (PK), Nurse_ID (FK), Shift_ID (FK), Allocation_Date, Workload_Hours</li>
                <li><code>Leaves:</code> ID (PK), Nurse_ID (FK), Start_Date, End_Date, Status (Pending/Approved)</li>
            </ul>
        `,
        'project-2': `
            <h3 class="modal-title">Apex Stock Trader</h3>
            <p class="modal-text"><strong>Core Architecture:</strong> Desktop Java GUI built using Swing components, adopting strict Object-Oriented Design patterns, local model caching, and multi-thread transaction routines.</p>
            
            <h4 class="modal-section-title">Platform Execution Pipeline</h4>
            <ul class="modal-list">
                <li><strong>View Model Layer (Swing):</strong> Listens to real-time events. Displays stock symbols, current prices, and trading history.</li>
                <li><strong>Transaction Engine:</strong> Binds user portfolio actions (buy, sell, cancel) into logical operations. Verifies liquidity, stock ownership, and cash balances before committing orders.</li>
                <li><strong>State Manager:</strong> Manages current user stocks, calculating average buy-in prices and profit/loss margins dynamically.</li>
                <li><strong>Ledger Auditor:</strong> Writes atomic transaction records to a persistent local ledger file for transaction tracking.</li>
            </ul>

            <h4 class="modal-section-title">Key Object-Oriented Principles Applied</h4>
            <ul class="modal-list">
                <li><strong>Encapsulation:</strong> Portfolio properties and cash levels are protected from direct modifications, exposed only through verified transaction interfaces.</li>
                <li><strong>Inheritance &amp; Polymorphism:</strong> Trade classes (BuyOrder, SellOrder) extend a base Order object to calculate tax adjustments.</li>
            </ul>
        `,
        'project-3': `
            <h3 class="modal-title">Safety Compliance Detector</h3>
            <p class="modal-text"><strong>Core Architecture:</strong> Python automation pipeline utilizing computational script models, image stream data ingestion, and file classification logs.</p>
            
            <h4 class="modal-section-title">Pipeline Sequence</h4>
            <ul class="modal-list">
                <li><strong>Data Ingestion:</strong> Retrieves image or video frames from visual feeds or logs.</li>
                <li><strong>Sizing &amp; Normalization:</strong> Resizes images, scales pixel values, and formats payloads for target models.</li>
                <li><strong>Visual Object Detection:</strong> Identifies target categories (e.g. helmets, vests, goggles) within active zones.</li>
                <li><strong>Compliance Logic Filter:</strong> Evaluates active objects against custom guidelines. Labels frames as 'Compliant' or 'Violation'.</li>
                <li><strong>Database Log Sync:</strong> Commits violation logs, bounding box matrices, and ISO timestamps to SQLite for security auditing.</li>
            </ul>

            <h4 class="modal-section-title">Automation &amp; Event Logging</h4>
            <ul class="modal-list">
                <li><strong>Violation Trigger:</strong> Automatically logs alerts if a worker lacks safety equipment, preventing manual monitoring.</li>
                <li><strong>Performance:</strong> Headless process execution ensures continuous monitoring without UI latency.</li>
            </ul>
        `,
        'project-4': `
            <h3 class="modal-title">E-Commerce Data Engineering &amp; Analytics</h3>
            <p class="modal-text"><strong>Core Architecture:</strong> End-to-end data pipeline — Python ETL for extraction, cleaning, and transformation; MySQL for structured storage; advanced SQL analytics; and an interactive Power BI dashboard for business insights.</p>

            <h4 class="modal-section-title">Pipeline Execution Sequence</h4>
            <ul class="modal-list">
                <li><strong>ETL Layer (Python + Pandas):</strong> Extracts raw sales data from CSV/Excel sources, cleans and transforms it using Pandas, then loads it into MySQL.</li>
                <li><strong>MySQL Storage:</strong> Structured relational schema stores orders, customers, products, categories, and regions for efficient querying.</li>
                <li><strong>SQL Analytics Engine:</strong> 45+ analytical queries using aggregations, CTEs, CASE WHEN, and window functions to generate business insights.</li>
                <li><strong>Power BI Dashboard:</strong> Interactive visualisations with KPI cards, Top 10 Products by Sales, and slicers for Order Year, Category, and Region.</li>
            </ul>

            <h4 class="modal-section-title">Key Business Results</h4>
            <ul class="modal-list">
                <li><strong>Total Sales:</strong> ~$15.36M</li>
                <li><strong>Total Profit:</strong> ~$2.30M &nbsp;|&nbsp; <strong>Profit Margin:</strong> ~15%</li>
                <li><strong>Total Orders:</strong> ~9,867 &nbsp;|&nbsp; <strong>Total Customers:</strong> 793</li>
                <li><strong>Insights Covered:</strong> Sales, profit, customers, products, categories, regions, and discounts.</li>
            </ul>
        `
    };

    docButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const docId = btn.getAttribute('data-doc');
            const content = projectDocs[docId];
            if (content) {
                modalContent.innerHTML = content;
                modalOverlay.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeModal = () => {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    };

    modalClose.addEventListener('click', closeModal);
    
    // Close modal clicking outside
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // ESC key closes modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
            closeModal();
        }
    });

    /* ==========================================
       7. Form Validation & Submission Handling
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success');
    const resetFormBtn = document.getElementById('btn-reset-form');

    const validators = {
        name: (value) => {
            return value.trim().length > 0;
        },
        email: (value) => {
            // Check standard email structures
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value);
        },
        message: (value) => {
            return value.trim().length > 0;
        }
    };

    const validateField = (inputEl) => {
        const fieldName = inputEl.getAttribute('name');
        const value = inputEl.value;
        const groupEl = inputEl.closest('.form-group');
        const validator = validators[fieldName];

        if (validator && !validator(value)) {
            groupEl.classList.add('error');
            groupEl.classList.remove('success');
            return false;
        } else {
            groupEl.classList.remove('error');
            groupEl.classList.add('success');
            return true;
        }
    };

    // Real-time keyup verification to clean up error indicators
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            validateField(input);
        });
        
        input.addEventListener('blur', () => {
            validateField(input);
        });
    });

    // Submit handler
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        inputs.forEach(input => {
            const isValid = validateField(input);
            if (!isValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');

            fetch('https://formsubmit.co/ajax/lavanyaviji410@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value
                })
            })
            .then(response => response.json())
            .then(data => {
                // Show success panel overlay
                successOverlay.classList.add('open');
                
                // Restore submit buttons and reset form fields
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
                
                // Clear success check border indicators
                const formGroups = contactForm.querySelectorAll('.form-group');
                formGroups.forEach(group => group.classList.remove('success', 'error'));
            })
            .catch(err => {
                console.error('Submission error:', err);
                submitBtn.innerHTML = '<span>Error! Try again.</span>';
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }
    });

    // Reset Success overlay action
    resetFormBtn.addEventListener('click', () => {
        successOverlay.classList.remove('open');
    });
});
