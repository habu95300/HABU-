// Initialize page merger
document.addEventListener('DOMContentLoaded', () => {
    // Force initialization of page merger
    window.pageMerger = new PageMerger();

    // Setup additional functionality
    setupAdditionalFeatures();
});

function setupAdditionalFeatures() {
    // Event listeners for buttons
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({top: 0, behavior: 'smooth'});
    });

    document.getElementById('prev-page').addEventListener('click', () => {
        window.pageMerger?.navigateToPrevious();
    });

    document.getElementById('next-page').addEventListener('click', () => {
        window.pageMerger?.navigateToNext();
    });

    // Mobile menu toggle
    document.addEventListener('click', (e) => {
        if (e.target.id === 'menu-toggle') {
            const nav = document.getElementById('main-nav');
            nav.classList.toggle('active');
        }
    });

    // Show/hide back to top and page controls
    window.addEventListener('scroll', () => {
        const backToTop = document.getElementById('back-to-top');
        const pageControls = document.getElementById('page-controls');

        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
            pageControls.style.opacity = '1';
            pageControls.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
            pageControls.style.opacity = '0';
            pageControls.style.visibility = 'hidden';
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Home: Go to top
        if ((e.ctrlKey || e.metaKey) && e.key === 'Home') {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
        }

        // Ctrl/Cmd + End: Go to bottom
        if ((e.ctrlKey || e.metaKey) && e.key === 'End') {
            e.preventDefault();
            window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'});
        }

        // Ctrl/Cmd + Number: Go to specific page
        if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '9') {
            e.preventDefault();
            const pageIndex = parseInt(e.key) - 1;
            if (window.pageMerger && window.pageMerger.pages[pageIndex]) {
                window.pageMerger.scrollToPage(window.pageMerger.pages[pageIndex].id);
            }
        }
    });

    // Touch gestures for mobile
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', (e) => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe up - next page
                window.pageMerger?.navigateToNext();
            } else {
                // Swipe down - previous page
                window.pageMerger?.navigateToPrevious();
            }
        }
    }

    // Add page transition effects
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    // Observe page sections when they're created
    const checkForSections = setInterval(() => {
        const sections = document.querySelectorAll('.page-section:not(.observed)');
        if (sections.length > 0) {
            sections.forEach(section => {
                section.classList.add('observed');
                observer.observe(section);
            });
        }

        // Stop checking after all pages are loaded
        if (sections.length === 0 && document.querySelectorAll('.page-section').length > 0) {
            clearInterval(checkForSections);
        }
    }, 500);
}

// Global functions for external control
window.goToPage = (pageId) => {
    window.pageMerger?.goToPage(pageId);
};

window.refreshCurrentPage = () => {
    const currentPage = window.pageMerger?.getCurrentPage();
    if (currentPage) {
        window.pageMerger.refreshPage(currentPage.id);
    }
};

window.getAllPages = () => {
    return window.pageMerger?.getAllPages() || [];
};

// Analytics and tracking (placeholder)
window.trackPageView = (pageId) => {
    console.log(`Page viewed: ${pageId}`);
    // Add your analytics code here
};

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page merger loaded in ${loadTime.toFixed(2)}ms`);
});
