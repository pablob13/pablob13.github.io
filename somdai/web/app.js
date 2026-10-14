// Somdai Web Interactivity & Showcase Controller

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Navbar Scroll Behavior
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.querySelector(".glass-nav").classList.add("scrolled");
        } else {
            navbar.querySelector(".glass-nav").classList.remove("scrolled");
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
            });
        });
    }

    // 4. Interactive Showcase Screen Switcher
    const showcaseTabs = document.querySelectorAll(".showcase-tab");
    const showcaseMockupImg = document.getElementById("showcase-mockup-img");
    const showcaseTitle = document.getElementById("showcase-title");
    const showcaseDesc = document.getElementById("showcase-desc");
    const showcasePill = document.getElementById("showcase-pill");

    const screenPills = {
        "1_dashboard_real.png": "Módulo Principal",
        "2_savings_real.png": "Gestión Financiera",
        "2_challenges_real.png": "Comunidad & Retos",
        "3_discover_real.png": "Inspiración IA & Guías",
        "4_profile_real.png": "Pasaporte de Viajes"
    };

    showcaseTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            showcaseTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const screen = tab.getAttribute("data-screen");
            const title = tab.getAttribute("data-title");
            const desc = tab.getAttribute("data-desc");

            if (showcaseMockupImg) {
                showcaseMockupImg.style.opacity = "0.2";
                showcaseMockupImg.style.transform = "scale(0.97)";
                setTimeout(() => {
                    showcaseMockupImg.src = "assets/images/" + screen;
                    showcaseMockupImg.style.opacity = "1";
                    showcaseMockupImg.style.transform = "scale(1)";
                }, 180);
            }

            if (showcaseTitle) showcaseTitle.textContent = title;
            if (showcaseDesc) showcaseDesc.textContent = desc;
            if (showcasePill && screenPills[screen]) {
                showcasePill.textContent = screenPills[screen];
            }
        });
    });

    // 5. Contact Form Inquiry Type Selector
    const inquiryPills = document.querySelectorAll(".form-pill-btn");
    const inquiryTypeInput = document.getElementById("inquiry-type-input");

    inquiryPills.forEach(pill => {
        pill.addEventListener("click", () => {
            inquiryPills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            const type = pill.getAttribute("data-type");
            if (inquiryTypeInput) {
                inquiryTypeInput.value = type;
            }
        });
    });

    // 6. Contact Form Submission (Automatic Background HTTP POST to pablo@okanpro.com)
    const contactForm = document.getElementById("contact-form");
    const submitBtn = document.getElementById("submit-btn");
    const successModal = document.getElementById("success-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const modalResponseText = document.getElementById("modal-response-text");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const company = document.getElementById("contact-company").value.trim() || "No especificada";
            const budget = document.getElementById("contact-budget").value;
            const message = document.getElementById("contact-message").value.trim();
            const type = inquiryTypeInput ? inquiryTypeInput.value : "Alianza / Partnership";

            // Visual loading state on button
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-sand" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Enviando información...</span>
            `;

            try {
                // Send directly to FormSubmit endpoint configured for pablo@okanpro.com
                const response = await fetch("https://formsubmit.co/ajax/pablo@okanpro.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        _subject: `[Somdai Web] Nueva Propuesta: ${type} - ${company} (${name})`,
                        _template: "table",
                        _captcha: "false",
                        "Nombre": name,
                        "Correo": email,
                        "Empresa o Marca": company,
                        "Tipo de Consulta": type,
                        "Presupuesto o Alcance": budget,
                        "Detalles": message,
                        "Fecha y Hora": new Date().toLocaleString("es-ES")
                    })
                });

                if (response.ok) {
                    if (modalResponseText) {
                        modalResponseText.textContent = `¡Muchas gracias ${name}! Tu mensaje y propuesta de "${type}" han sido enviados directamente a nuestro equipo (pablo@okanpro.com). Te responderemos en menos de 24 horas.`;
                    }
                    if (successModal) {
                        successModal.classList.remove("hidden");
                    }
                    contactForm.reset();
                    inquiryPills.forEach(p => p.classList.remove("active"));
                    if (inquiryPills[0]) inquiryPills[0].classList.add("active");
                } else {
                    throw new Error("No se pudo completar el envío");
                }
            } catch (err) {
                console.error("Error al enviar formulario:", err);
                // Fallback direct email client if network blocks external AJAX
                const subject = encodeURIComponent(`[Somdai Web] ${type} - ${company} (${name})`);
                const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\nEmpresa: ${company}\nTipo: ${type}\nPresupuesto: ${budget}\n\nMensaje:\n${message}`);
                window.location.href = `mailto:pablo@okanpro.com?subject=${subject}&body=${body}`;

                if (modalResponseText) {
                    modalResponseText.textContent = `Hemos preparado tu propuesta para enviarla a pablo@okanpro.com. Te responderemos en menos de 24 horas.`;
                }
                if (successModal) {
                    successModal.classList.remove("hidden");
                }
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                if (window.lucide) {
                    lucide.createIcons();
                }
            }
        });
    }

    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener("click", () => {
            successModal.classList.add("hidden");
        });
    }

    // 7. FAQ Accordion Toggle
    const faqToggles = document.querySelectorAll(".faq-toggle");
    faqToggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            const content = toggle.nextElementSibling;
            const isOpen = !content.classList.contains("hidden");

            document.querySelectorAll(".faq-content").forEach(c => c.classList.add("hidden"));
            document.querySelectorAll(".faq-toggle").forEach(t => t.classList.remove("active"));

            if (!isOpen) {
                content.classList.remove("hidden");
                toggle.classList.add("active");
            }
        });
    });
});
