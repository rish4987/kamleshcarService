const toggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
});

document.querySelectorAll('.nav-links a, .footer-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            
            const targetPosition = targetSection.offsetTop - navbarHeight;
            
            smoothScrollTo(targetPosition, 800);
        }
        
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const startTime = performance.now();

    function animation(currentTime) {
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        const ease = progress < 0.5 
            ? 2 * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        window.scrollTo(0, startPosition + distance * ease);
        
        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}

const backToTopBtn = document.getElementById('back-to-top');

let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    
    scrollTimeout = setTimeout(() => {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0';
            setTimeout(() => {
                if (window.pageYOffset <= 300) {
                    backToTopBtn.style.display = 'none';
                }
            }, 300);
        }
    }, 10);
});

backToTopBtn.addEventListener('click', () => {
    smoothScrollTo(0, 600);
});

const scrollIndicator = document.getElementById('scroll-indicator');

function updateScrollIndicator() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;
    
    scrollIndicator.style.transform = `scaleX(${scrollPercent})`;
}

let indicatorTimeout;
window.addEventListener('scroll', () => {
    if (indicatorTimeout) {
        clearTimeout(indicatorTimeout);
    }
    
    indicatorTimeout = setTimeout(updateScrollIndicator, 10);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Home' && e.ctrlKey) {
        e.preventDefault();
        smoothScrollTo(0, 600);
    }
    
    if (e.key === 'End' && e.ctrlKey) {
        e.preventDefault();
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        smoothScrollTo(maxScroll, 600);
    }
    
    if (e.key === 'PageUp') {
        e.preventDefault();
        const currentScroll = window.pageYOffset;
        const scrollAmount = window.innerHeight * 0.8;
        smoothScrollTo(Math.max(0, currentScroll - scrollAmount), 400);
    }
    
    if (e.key === 'PageDown') {
        e.preventDefault();
        const currentScroll = window.pageYOffset;
        const scrollAmount = window.innerHeight * 0.8;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        smoothScrollTo(Math.min(maxScroll, currentScroll + scrollAmount), 400);
    }
});

let touchStartY = 0;
let touchStartTime = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
    touchStartTime = Date.now();
}, { passive: true });

document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    const touchEndTime = Date.now();
    const deltaY = touchStartY - touchEndY;
    const deltaTime = touchEndTime - touchStartTime;
    
    if (Math.abs(deltaY) > 50 && deltaTime < 300) {
        if (deltaY > 0) {
            const currentScroll = window.pageYOffset;
            const scrollAmount = window.innerHeight * 0.5;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            smoothScrollTo(Math.min(maxScroll, currentScroll + scrollAmount), 300);
        } else {
            const currentScroll = window.pageYOffset;
            const scrollAmount = window.innerHeight * 0.5;
            smoothScrollTo(Math.max(0, currentScroll - scrollAmount), 300);
        }
    }
}, { passive: true });

// Form validation and submission
const contactForm = document.querySelector('.contact-form');
const formMessage = document.createElement('div');
formMessage.style.marginTop = '15px';
formMessage.style.fontSize = '1rem';
formMessage.style.fontWeight = 'bold';

if (contactForm) {
    contactForm.appendChild(formMessage);

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const message = this.querySelector('textarea').value.trim();
        const submitBtn = this.querySelector('button');

        formMessage.textContent = '';
        formMessage.style.color = '';

        if (!name || !email || !message) {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.color = '#ff6b6b';
            return;
        }

        if (!isValidEmail(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = '#ff6b6b';
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        formMessage.textContent = 'Sending your message...';
        formMessage.style.color = '#00bcd4';

        setTimeout(() => {
            formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            formMessage.style.color = '#4caf50';
            this.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }, 2000);
    });
}

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            const img = entry.target.querySelector('img[loading="lazy"]');
            if (img && !img.dataset.loaded) {
                img.dataset.loaded = 'true';
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                img.onerror = () => {
                    img.style.opacity = '1';
                };
            }
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

const homeImageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.1 });

const homeImage = document.querySelector('.home-image');
if (homeImage) {
    homeImageObserver.observe(homeImage);
}

const serviceObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 200); 
        }
    });
}, serviceObserverOptions);

document.querySelectorAll('.service-item').forEach(item => {
    serviceObserver.observe(item);
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function preloadImages() {
    const criticalImages = [
        './images/header.png',
        './images/567777.png',
        './images/oil-change.jpg',
        './images/tire-inspection.jpg',
        './images/brake-inspection.jpg',
        './images/engine-inspection.jpg',
        './images/battery.jpg',
        './images/ecu-inspection.jpg',
        './images/wheel.jpg',
        './images/denting-painting.jpg'
    ];

    const lazyImages = [
        './images/Toyota.png',
        './images/Boshh.png',
        './images/Suzuki.png',
        './images/tata.png',
        './images/team-work.jpg'
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src && !img.dataset.loaded) {
                    img.src = img.dataset.src;
                    img.dataset.loaded = 'true';
                    imageObserver.unobserve(img);
                }
            }
        });
    }, { rootMargin: '100px' });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    preloadImages();
    
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const cursor = document.createElement('div');
        cursor.classList.add('cursor');
        document.body.appendChild(cursor);

        const cursorTrail = document.createElement('div');
        cursorTrail.classList.add('cursor-trail');
        document.body.appendChild(cursorTrail);

        let mouseX = 0;
        let mouseY = 0;
        let trailX = 0;
        let trailY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursor.style.left = mouseX - 10 + 'px';
            cursor.style.top = mouseY - 10 + 'px';
        });

        function animateTrail() {
            trailX += (mouseX - trailX) * 0.1;
            trailY += (mouseY - trailY) * 0.1;

            cursorTrail.style.left = trailX - 4 + 'px';
            cursorTrail.style.top = trailY - 4 + 'px';

            requestAnimationFrame(animateTrail);
        }
        animateTrail();

        const hoverElements = document.querySelectorAll('a, button, .service-item, .brand-partner-item, .testimonial-item, .contact-form input, .contact-form textarea, .contact-form button');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });

        document.addEventListener('mousedown', () => {
            cursor.classList.add('click');
        });
        document.addEventListener('mouseup', () => {
            cursor.classList.remove('click');
        });
    }
});
