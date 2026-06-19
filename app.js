document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initHeroAnimations();
    initScrollAnimations();
    initCounters();
    initSimulator();
    initFaq();
    initForm();
});

// Mobile Menu Navigation Toggle
function initMobileMenu() {
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const mobileMenu = document.querySelector(".mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
        const icon = menuBtn.querySelector("i");
        if (mobileMenu.classList.contains("active")) {
            icon.className = "fa-solid fa-xmark";
        } else {
            icon.className = "fa-solid fa-bars";
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            menuBtn.querySelector("i").className = "fa-solid fa-bars";
        });
    });
}

// Hero Entrance Animations (On Page Load)
function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });

    // Set initial states to prevent flash of unstyled content
    gsap.set([".navbar", ".badge-custom", ".hero-title", ".hero-subtitle", ".hero-features .feat-item", ".hero-form-card"], {
        opacity: 0
    });

    tl.fromTo(".navbar", 
        { y: -80, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8 }
    );
    
    tl.fromTo(".badge-custom", 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1 }, 
        "-=0.4"
    );

    tl.fromTo(".hero-title", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1 }, 
        "-=0.5"
    );

    tl.fromTo(".hero-subtitle", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1 }, 
        "-=0.5"
    );

    tl.fromTo(".hero-features .feat-item", 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.15 }, 
        "-=0.5"
    );

    tl.fromTo(".hero-form-card", 
        { scale: 0.96, opacity: 0, y: 30 }, 
        { scale: 1, opacity: 1, y: 0, duration: 1 }, 
        "-=0.8"
    );
}

// Intersection Observer + GSAP (Extremely robust viewport entrance animations)
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -10% 0px", // triggers when 10% of element is in view
        threshold: 0.15
    };

    // Helper to create observers for sections
    const observeSection = (selector, animationCallback) => {
        const element = document.querySelector(selector);
        if (!element) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animationCallback(entry.target);
                    observer.unobserve(entry.target); // Animate once
                }
            });
        }, observerOptions);

        observer.observe(element);
    };

    // 1. Oportunidade Section
    observeSection(".oportunidade-grid", () => {
        gsap.fromTo(".oportunidade-card.card-tradicional", 
            { x: -50, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
        );
        gsap.fromTo(".product-showcase", 
            { scale: 0.8, opacity: 0 }, 
            { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.5)" }
        );
        gsap.fromTo(".oportunidade-card.card-divulgapao", 
            { x: 50, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
        );
    });

    // 2. Como Funciona Section
    observeSection(".timeline", () => {
        gsap.fromTo(".timeline-item", 
            { y: 40, opacity: 0 }, 
            { y: 0, opacity: 1, stagger: 0.2, duration: 0.7, ease: "power2.out" }
        );
    });

    // 3. Investimento Section
    observeSection(".investimento-grid", () => {
        gsap.fromTo(".plan-card", 
            { y: 40, opacity: 0 }, 
            { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: "power2.out" }
        );
    });

    // 4. Diferenciais Section (Fixed: guaranteed to trigger)
    // Set initial state of cards in CSS or using gsap.set to be safe
    gsap.set(".dif-card", { opacity: 0, y: 30 });
    
    observeSection(".diferenciais-grid", () => {
        gsap.to(".dif-card", {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: "power2.out"
        });
    });

    // 5. Testimonials Section
    gsap.set(".dep-card", { opacity: 0, scale: 0.96 });
    
    observeSection(".depoimentos-carousel", () => {
        gsap.to(".dep-card", {
            scale: 1,
            opacity: 1,
            stagger: 0.15,
            duration: 0.7,
            ease: "power2.out"
        });
    });
}

// Counter Up Animation (using native IntersectionObserver for robust trigger)
function initCounters() {
    const valueDisplays = document.querySelectorAll(".numero-val");
    if (valueDisplays.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const endValue = parseInt(element.getAttribute("data-target"));
                animateSingleCounter(element, endValue);
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });

    valueDisplays.forEach(display => observer.observe(display));
}

function animateSingleCounter(element, endValue) {
    let startValue = 0;
    const duration = 2000; // total duration in ms
    const stepTime = Math.max(Math.floor(duration / endValue), 10);
    
    if (endValue === 100) {
        let counter = setInterval(() => {
            startValue += 1;
            element.textContent = startValue + "%";
            if (startValue >= endValue) clearInterval(counter);
        }, 15);
    } else if (endValue === 10) {
        let counter = setInterval(() => {
            startValue += 1;
            element.textContent = "+" + startValue + "M";
            if (startValue >= endValue) clearInterval(counter);
        }, 150);
    } else {
        const increment = Math.ceil(endValue / (duration / stepTime));
        let counter = setInterval(() => {
            startValue += increment;
            if (startValue >= endValue) {
                startValue = endValue;
                clearInterval(counter);
            }
            element.textContent = "+" + startValue;
        }, stepTime);
    }
}

// Profit Simulator Slider
function initSimulator() {
    const slider = document.getElementById("spaces-slider");
    const spacesValue = document.getElementById("spaces-value");
    const profitValue = document.getElementById("profit-value");

    if (!slider) return;

    slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        spacesValue.textContent = `${val} / 22`;
        
        // Simulação: Lucro = Número de espaços vendidos * R$ 516,66
        const simulatedProfit = val * 516.66;
        
        // Formatar BRL
        const formatted = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(simulatedProfit);

        profitValue.textContent = formatted;
    });
}

// FAQ Accordion
function initFaq() {
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains("active");

            // Close all open items
            document.querySelectorAll(".faq-item").forEach(item => {
                item.classList.remove("active");
            });

            // Toggle selected item
            if (!isActive) {
                faqItem.classList.add("active");
            }
        });
    });
}

// Lead Form Handler
function initForm() {
    const form = document.getElementById("lead-form");
    const formSuccess = document.getElementById("form-success");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector(".btn-submit");
        
        // Show spinner / loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando...';

        // Simulate API call
        setTimeout(() => {
            // Hide Form body
            form.classList.add("hidden");
            form.previousElementSibling.classList.add("hidden"); // Hide form header
            
            // Show success message
            formSuccess.classList.remove("hidden");
            gsap.fromTo("#form-success", 
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" }
            );
        }, 1500);
    });
}
