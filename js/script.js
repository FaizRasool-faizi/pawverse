document.addEventListener('DOMContentLoaded', () => {

    // --- NAVBAR BLUR ON SCROLL ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- HERO SLIDER AUTO-PLAY WITH TEXT ANIMATION ---
    const slides = document.querySelectorAll('.slide');
    const heroTitle = document.getElementById('hero-title');
    
    const categoryTitles = [
        "Exquisite Avians",
        "Loyal Companions",
        "Aquatic Serenity"
    ];

    let currentSlide = 0;

    const nextSlide = () => {
        slides[currentSlide].classList.remove('active');
        
        // Fade out text slightly
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(10px)';
        
        currentSlide = (currentSlide + 1) % slides.length;
        
        setTimeout(() => {
            slides[currentSlide].classList.add('active');
            heroTitle.textContent = categoryTitles[currentSlide];
            
            // Fade text back in
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
            heroTitle.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
        }, 400); // Wait for transition out before swapping text
    };

    // Initialize slide interval
    setInterval(nextSlide, 6000);

    // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const href = this.getAttribute('href');
            
            // If it's just a dummy link or logo pointing to "#", scroll to top
            if (href === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return; // Exit the function early
            }

            // Otherwise, find the target element and scroll to it
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER) ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once revealed
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- PARALLAX HERO EFFECT ---
    const heroContent = document.getElementById('hero-content');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        // Move text down at half the speed of the scroll for depth
        if (scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });
});