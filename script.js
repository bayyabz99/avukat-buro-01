document.addEventListener('DOMContentLoaded', () => {

    /* ======= Header Scroll Effect ======= */
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ======= Mobile Menu Toggle ======= */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown > .nav-link)');

    mobileMenuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a direct link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileMenuToggle.querySelector('i').classList.remove('fa-xmark');
                mobileMenuToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    /* ======= Mobile Dropdown Toggle ======= */
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');

        link.addEventListener('click', (e) => {
            // Only apply toggle logic on mobile view
            if (window.innerWidth <= 768) {
                e.preventDefault(); // Prevent direct jump if acting as a menu toggle
                dropdown.classList.toggle('active');
                const icon = link.querySelector('i');
                if (dropdown.classList.contains('active')) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                } else {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            }
        });
    });

    /* ======= EmailJS Form Submission ======= */
    const contactForm = document.getElementById('contact-form');
    const notification = document.getElementById('form-notification');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            // 22. Advanced Form Validation
            const phone = document.getElementById('user_phone').value;
            const email = document.getElementById('user_email').value;
            const phoneRegex = /^[0-9\s\-\+\(\)]{10,15}$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if(phone && !phoneRegex.test(phone)) {
                alert('Lütfen geçerli bir telefon numarası giriniz. (Örn: 0555 555 5555)');
                return;
            }
            if(email && !emailRegex.test(email)) {
                alert('Lütfen geçerli bir e-posta adresi giriniz.');
                return;
            }

            // Disable button to prevent multiple submissions
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="btn-text">Gönderiliyor...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            // EmailJS sendForm param1: service_id, param2: template_id, param3: form selected
            // NOT: Gerçek projede service_id ve template_id sizin EmailJS panelinizden alınmalıdır.

            emailjs.sendForm('service_65m4223', 'template_lpgghkv', this)
                .then(() => {
                    // Success
                    notification.classList.remove('hidden');
                    contactForm.reset();

                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span class="btn-text">Gönder</span> <i class="fa-solid fa-paper-plane"></i>';

                    // Hide notification after 5 seconds
                    setTimeout(() => {
                        notification.classList.add('hidden');
                    }, 5000);
                }, (error) => {
                    // Failed (in a real scenario, handle error)
                    console.log('FAILED...', error);
                    alert("Mesaj gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.");

                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span class="btn-text">Gönder</span> <i class="fa-solid fa-paper-plane"></i>';
                });
        });
    }

    /* ======= FAQ Accordion ======= */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                if(faq.querySelector('i')) faq.querySelector('i').classList.replace('fa-chevron-up', 'fa-chevron-down');
            });
            if (!isActive) {
                item.classList.add('active');
                if(item.querySelector('i')) item.querySelector('i').classList.replace('fa-chevron-down', 'fa-chevron-up');
            }
        });
    });

    /* ======= PHASE 1: GLOBAL FEATURES INJECTION ======= */
    
    // 10. Preloader Injection
    const preloaderHtml = `<div id="preloader"><div class="spinner"></div></div>`;
    document.body.insertAdjacentHTML('afterbegin', preloaderHtml);
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.remove(), 500);
        }, 300); // 300ms min delay for smooth feeling
    });

    // 14. & 18. Back to Top and WhatsApp FAB Injection
    const floatingHtml = `
        <a id="whatsappFab" href="https://wa.me/905550000000" target="_blank" aria-label="WhatsApp Canlı Destek">
            <i class="fa-brands fa-whatsapp"></i>
        </a>
        <div id="backToTop" aria-label="Yukarı Çık">
            <i class="fa-solid fa-arrow-up"></i>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', floatingHtml);
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) backToTopBtn.classList.add('show');
        else backToTopBtn.classList.remove('show');
    });
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 19. Cookie Banner
    if (!localStorage.getItem('cookiesAccepted')) {
        const cookieHtml = `
            <div id="cookieBanner">
                <p>Sizlere daha iyi hizmet sunabilmek için web sitemizde çerezler kullanılmaktadır. Sitemizi kullanmaya devam ederek KVKK politikamızı ve çerezleri kabul etmiş olursunuz.</p>
                <button id="acceptCookies">Kabul Et</button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', cookieHtml);
        setTimeout(() => document.getElementById('cookieBanner').classList.add('show'), 1500);
        document.getElementById('acceptCookies').addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            document.getElementById('cookieBanner').classList.remove('show');
        });
    }


    // 24. Dynamic Copyright Year
    const footerLines = document.querySelectorAll('.footer-bottom p');
    footerLines.forEach(p => {
        p.innerHTML = p.innerHTML.replace('2026', new Date().getFullYear());
    });

    // 23. Limited Text Copy Protection
    document.addEventListener('copy', (e) => {
        const selection = window.getSelection().toString();
        if (selection.length > 50) { // Sadece uzun metinleri kopyalarken
            e.clipboardData.setData('text/plain', selection + '\n\n---\nKaynak: Kurumsal Hukuk Bürosu - Hukuki Danışmanlık.\nİzinsiz alıntı yapılamaz.');
            e.preventDefault();
        }
    });

    /* ======= PHASE 2: ARTICLE SPECIFIC FEATURES ======= */
    const articleContent = document.getElementById('articleContent');
    
    if (articleContent) {
        // 2. Reading Time Estimator
        const textArea = articleContent.innerText;
        const wordCount = textArea.trim().split(/\s+/).length;
        const readingTime = Math.max(1, Math.ceil(wordCount / 200)); // varsayım: dakikada 200 kelime
        const readTimeEl = document.getElementById('readTimeEstimate');
        if(readTimeEl) readTimeEl.innerHTML = `<i class="fa-solid fa-stopwatch"></i> ${readingTime} dakika okuma süresi`;

        // 3. Reading Progress Bar
        const progressBar = document.createElement('div');
        progressBar.id = 'progressBar';
        document.body.prepend(progressBar);

        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        });

        // 5. Font Resize Logic
        const btnIncrease = document.getElementById('btnIncreaseFont');
        const btnDecrease = document.getElementById('btnDecreaseFont');
        let currentSize = 1.1; // rem
        
        if (btnIncrease && btnDecrease) {
            btnIncrease.addEventListener('click', () => {
                if (currentSize < 1.6) { currentSize += 0.1; articleContent.style.fontSize = currentSize + 'rem'; }
            });
            btnDecrease.addEventListener('click', () => {
                if (currentSize > 0.9) { currentSize -= 0.1; articleContent.style.fontSize = currentSize + 'rem'; }
            });
        }

        // 17. Copy Link to Clipboard
        const copyBtn = document.getElementById('btnCopyLink');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    const icon = copyBtn.querySelector('i');
                    icon.classList.replace('fa-link', 'fa-check');
                    setTimeout(() => icon.classList.replace('fa-check', 'fa-link'), 2000);
                });
            });
        }

        // 16. Share Buttons
        const shareTwitter = document.getElementById('shareTwitter');
        const shareLinkedIn = document.getElementById('shareLinkedIn');
        const shareWhatsapp = document.getElementById('shareWhatsapp');
        const pageUrl = encodeURIComponent(window.location.href);
        const pageTitle = encodeURIComponent(document.title);

        if (shareTwitter) shareTwitter.onclick = () => window.open(`https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`, '_blank');
        if (shareLinkedIn) shareLinkedIn.onclick = () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`, '_blank');
        if (shareWhatsapp) shareWhatsapp.onclick = () => window.open(`https://api.whatsapp.com/send?text=${pageTitle} %0A ${pageUrl}`, '_blank');
        
        // 4. Dynamic Auto-TOC Generation
        const tocList = document.getElementById('dynamicToc');
        if (tocList) {
            const headings = articleContent.querySelectorAll('h2');
            headings.forEach((heading, ind) => {
                if(!heading.id) heading.id = 'heading-' + ind;
                const a = document.createElement('a');
                a.href = '#' + heading.id;
                a.innerText = heading.innerText;
                tocList.appendChild(a);
            });
        }
    }

    // 11. Intersection Observer (Scroll Animations)
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // 25. Front-End Content Search Algorithm
    const searchInput = document.getElementById('articleSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const filter = this.value.toLowerCase();
            const articles = document.querySelectorAll('.article-list-item');
            
            articles.forEach(article => {
                const text = article.innerText.toLowerCase();
                if (text.includes(filter)) {
                    article.style.display = 'flex';
                } else {
                    article.style.display = 'none';
                }
            });
        });
    }

});
