document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', mainNav.classList.contains('active'));
        });

        // Close menu when a nav link is clicked (for smooth scroll)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Hide header on scroll down, show on scroll up
    const header = document.querySelector('.main-header');
    if (header) {
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
                // Scroll Down
                header.style.top = `-${header.offsetHeight}px`;
            } else {
                // Scroll Up
                header.style.top = '0';
            }
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling

            if (window.scrollY > 50) { // Adjust scroll threshold as needed
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Animation on scroll
    const scrollElements = document.querySelectorAll('.fade-in-section, .product-item');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    }

    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });

    // Initial check
    handleScrollAnimation();

    const searchContainer = document.querySelector('.search-container');
    const searchButton = document.querySelector('.search-button');
    if (searchButton && searchContainer) {
        searchButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent click from immediately closing the bar
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                document.querySelector('.search-input').focus();
            }
        });
    }

    // Close search bar if user clicks outside
    document.addEventListener('click', (e) => {
        if (searchContainer && !searchContainer.contains(e.target)) {
            searchContainer.classList.remove('active');
        }
    });

    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const products = document.querySelectorAll('.product-item');
            const productGrid = document.querySelector('.product-grid');
            let hasResults = false;

            products.forEach(product => {
                const productName = product.querySelector('h3').textContent.toLowerCase();
                if (productName.includes(searchTerm)) {
                    product.style.display = 'block';
                    hasResults = true;
                } else {
                    product.style.display = 'none';
                }
            });

            // Optional: Show a message if no results are found
            let noResultsMessage = productGrid.querySelector('.no-results');
            if (!hasResults && !noResultsMessage) {
                noResultsMessage = document.createElement('p');
                noResultsMessage.classList.add('no-results');
                noResultsMessage.textContent = 'No scents found.';
                noResultsMessage.style.textAlign = 'center';
                noResultsMessage.style.width = '100%';
                productGrid.appendChild(noResultsMessage);
            } else if (hasResults && noResultsMessage) {
                noResultsMessage.remove();
            }
        });
    }
});

