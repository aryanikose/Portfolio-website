document.addEventListener("DOMContentLoaded", () => {
    // 0. Hero typewriter reveal
    const typewriterEl = document.getElementById("typewriter-text");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typewriterEl && !prefersReducedMotion) {
        const roles = [
            "Full Stack Developer",
            "MERN Developer",
            "Frontend Engineer",
            "Problem Solver"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeStep = () => {
            const currentRole = roles[roleIndex];

            if (!isDeleting) {
                charIndex += 1;
                typewriterEl.textContent = currentRole.slice(0, charIndex);

                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(typeStep, 1800);
                    return;
                }
                setTimeout(typeStep, 75);
            } else {
                charIndex -= 1;
                typewriterEl.textContent = currentRole.slice(0, charIndex);

                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeStep, 350);
                    return;
                }
                setTimeout(typeStep, 40);
            }
        };

        typewriterEl.textContent = "";
        setTimeout(typeStep, 400);
    }

    // 1. Mobile navigation toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-link");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navItems.forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. Active navigation link highlight on scroll
    const sections = document.querySelectorAll("main section[id]");

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 120;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollY >= top && scrollY < top + height) {
                navItems.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // 3. Project category filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });
            button.classList.add("active");
            button.setAttribute("aria-selected", "true");

            projectCards.forEach((card) => {
                const matches = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !matches);
            });
        });
    });

    // 4. Print / Save Resume as PDF
    const printBtn = document.getElementById("print-resume-btn");
    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }

    // 5. Copy email address to clipboard
    const copyEmailBtn = document.getElementById("copy-email-btn");
    const contactEmail = document.getElementById("contact-email");

    if (copyEmailBtn && contactEmail) {
        copyEmailBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(contactEmail.textContent.trim());
                copyEmailBtn.textContent = "Copied!";
                setTimeout(() => {
                    copyEmailBtn.textContent = "Copy";
                }, 2000);
            } catch {
                copyEmailBtn.textContent = "Copy failed";
            }
        });
    }

    // 6. Contact form validation & feedback
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const message = contactForm.message.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !message) {
                formStatus.textContent = "Please fill in all fields before sending.";
                formStatus.className = "form-status error";
                return;
            }

            if (!emailPattern.test(email)) {
                formStatus.textContent = "Please enter a valid email address.";
                formStatus.className = "form-status error";
                return;
            }

            formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
            formStatus.className = "form-status success";
            contactForm.reset();
        });
    }

    // 7. Scroll reveal animation
    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add("visible"));
    }

    // 8. Current year in footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = String(new Date().getFullYear());
    }
});
