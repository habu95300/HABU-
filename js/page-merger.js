class PageMerger {
    constructor() {
        this.pages = [
            { id: 'home', title: 'Home' },
            { id: 'about', title: 'About' },
            { id: 'services', title: 'Services' },
            { id: 'contact', title: 'Contact' }
        ];
        this.currentPageIndex = 0;
        this.container = document.body;

        this.createHeader();
        this.createPageSections();
        this.updateActiveNav();

        // Add a floating nav for desktop
        this.createFloatingNav();
    }

    createHeader() {
        const header = document.createElement('header');
        header.style.position = 'fixed';
        header.style.top = '0';
        header.style.left = '0';
        header.style.right = '0';
        header.style.background = 'white';
        header.style.padding = '1rem 2rem';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        header.style.zIndex = '1000';

        const logo = document.createElement('div');
        logo.textContent = 'HABU.COM.IN';
        logo.style.fontWeight = 'bold';
        logo.style.fontSize = '1.5rem';
        header.appendChild(logo);

        const nav = document.createElement('nav');
        nav.id = 'main-nav';
        this.pages.forEach(page => {
            const link = document.createElement('a');
            link.href = `#${page.id}`;
            link.textContent = page.title;
            link.className = 'nav-link';
            link.style.margin = '0 1rem';
            link.style.textDecoration = 'none';
            link.style.color = '#333';
            link.style.position = 'relative';
            link.onclick = (e) => {
                e.preventDefault();
                this.scrollToPage(page.id);
            };
            nav.appendChild(link);
        });
        header.appendChild(nav);

        const menuToggle = document.createElement('button');
        menuToggle.id = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.style.display = 'none'; // Hidden by default, shown by CSS media query
        menuToggle.style.background = 'none';
        menuToggle.style.border = 'none';
        menuToggle.style.fontSize = '1.5rem';
        header.appendChild(menuToggle);

        this.container.prepend(header);
    }

    createPageSections() {
        this.pages.forEach((page, index) => {
            const section = document.createElement('section');
            section.id = page.id;
            section.className = 'page-section';
            section.style.height = '100vh';
            section.style.display = 'flex';
            section.style.alignItems = 'center';
            section.style.justifyContent = 'center';
            section.style.borderBottom = '1px solid #eee';

            const title = document.createElement('h1');
            title.textContent = `This is the ${page.title} page.`;
            title.style.fontSize = '3rem';
            section.appendChild(title);

            // Add some content to make scrolling visible
            if (index === 0) {
                 section.style.marginTop = '70px'; // Offset for fixed header
            }

            this.container.appendChild(section);
        });
    }

    createFloatingNav() {
        const floatingNav = document.createElement('nav');
        floatingNav.id = 'floating-nav';
        floatingNav.style.position = 'fixed';
        floatingNav.style.top = '50%';
        floatingNav.style.right = '2rem';
        floatingNav.style.transform = 'translateY(-50%)';
        floatingNav.style.display = 'flex';
        floatingNav.style.flexDirection = 'column';
        floatingNav.style.gap = '1rem';

        this.pages.forEach(page => {
            const dot = document.createElement('a');
            dot.href = `#${page.id}`;
            dot.className = 'nav-dot';
            dot.title = page.title;
            dot.style.width = '12px';
            dot.style.height = '12px';
            dot.style.borderRadius = '50%';
            dot.style.background = '#ccc';
            dot.style.transition = 'background 0.3s';
            dot.onclick = (e) => {
                e.preventDefault();
                this.scrollToPage(page.id);
            };
            floatingNav.appendChild(dot);
        });
        this.container.appendChild(floatingNav);
        this.updateActiveNav();
    }

    updateActiveNav() {
        const scrollPosition = window.pageYOffset + window.innerHeight / 2;

        this.pages.forEach((page, index) => {
            const section = document.getElementById(page.id);
            if (section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
                this.currentPageIndex = index;
            }
        });

        const dots = document.querySelectorAll('#floating-nav .nav-dot');
        dots.forEach((dot, index) => {
            dot.style.background = index === this.currentPageIndex ? '#2563eb' : '#ccc';
        });
    }

    scrollToPage(pageId) {
        const element = document.getElementById(pageId);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 70, // Adjust for header height
                behavior: 'smooth'
            });
        }
    }

    navigateToNext() {
        if (this.currentPageIndex < this.pages.length - 1) {
            this.currentPageIndex++;
            this.scrollToPage(this.pages[this.currentPageIndex].id);
        }
    }

    navigateToPrevious() {
        if (this.currentPageIndex > 0) {
            this.currentPageIndex--;
            this.scrollToPage(this.pages[this.currentPageIndex].id);
        }
    }

    getCurrentPage() {
        return this.pages[this.currentPageIndex];
    }

    getAllPages() {
        return this.pages;
    }

    refreshPage(pageId) {
        console.log(`Refreshing page: ${pageId}`);
        // In a real app, this would re-fetch and render content
        const section = document.getElementById(pageId);
        if (section) {
            section.style.transition = 'opacity 0.3s';
            section.style.opacity = '0.5';
            setTimeout(() => {
                section.style.opacity = '1';
            }, 300);
        }
    }
}

// Listen for scroll to update active nav dot
window.addEventListener('scroll', () => {
    if (window.pageMerger) {
        window.pageMerger.updateActiveNav();
    }
});
