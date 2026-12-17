/* ================================
   EvoRobust @ NeurIPS 2026 Workshop
   Main JavaScript
   ================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // Navbar shadow on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 10) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth scroll for anchor links (fallback for older browsers)
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Photo gallery lightbox
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = '<img src="" alt="">' +
            '<div class="lightbox-caption"></div>' +
            '<button class="lightbox-close" aria-label="Close">&times;</button>' +
            '<button class="lightbox-prev" aria-label="Previous photo">&#8249;</button>' +
            '<button class="lightbox-next" aria-label="Next photo">&#8250;</button>';
        document.body.appendChild(lightbox);

        const lbImg = lightbox.querySelector('img');
        const lbCaption = lightbox.querySelector('.lightbox-caption');
        let currentIndex = 0;

        const showPhoto = function(index) {
            currentIndex = (index + galleryItems.length) % galleryItems.length;
            const img = galleryItems[currentIndex].querySelector('img');
            lbImg.src = img.getAttribute('data-full') || img.src;
            lbImg.alt = img.alt;
            lbCaption.textContent = galleryItems[currentIndex].getAttribute('data-caption') || '';
        };

        const openLightbox = function(index) {
            showPhoto(index);
            lightbox.classList.add('open');
            document.body.classList.add('lightbox-open');
        };

        const closeLightbox = function() {
            lightbox.classList.remove('open');
            document.body.classList.remove('lightbox-open');
        };

        galleryItems.forEach(function(item, index) {
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.addEventListener('click', function() {
                openLightbox(index);
            });
            item.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') openLightbox(index);
            });
        });

        lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        lightbox.querySelector('.lightbox-prev').addEventListener('click', function(e) {
            e.stopPropagation();
            showPhoto(currentIndex - 1);
        });
        lightbox.querySelector('.lightbox-next').addEventListener('click', function(e) {
            e.stopPropagation();
            showPhoto(currentIndex + 1);
        });
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', function(e) {
            if (!lightbox.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
            if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
        });
    }
});
