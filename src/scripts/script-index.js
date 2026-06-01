document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('#main-nav a');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');

        // Si le chemin correspond ou si c'est l'accueil par défaut
        if (linkPath === currentPath || (currentPath === "" && linkPath === "index.html")) {
            // On n'ajoute pas le style actif au bouton "Nous contacter"
            if (!link.classList.contains('bg-[#12842D]')) {
                link.classList.add('nav-link-active');
            }
        }
    });
});



document.addEventListener('DOMContentLoaded', () => {
    // --- MENU BURGER ---
    const burgerBtn = document.getElementById('burger-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const burgerIcon = document.getElementById('burger-icon');
    const closeIcon = document.getElementById('close-icon');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');

    const closeMobileMenu = () => {
        mobileMenu.classList.add('translate-x-full');
        mobileMenu.classList.add('hidden');
        menuOverlay.classList.add('hidden');
        burgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    };

    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('translate-x-full');
        menuOverlay.classList.toggle('hidden');
        burgerIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    mobileMenuCloseBtn?.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-nav-item').forEach(link => link.addEventListener('click', closeMobileMenu));

    // Fermer le menu quand on clique sur l'overlay
    menuOverlay.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
        mobileMenu.classList.add('hidden');
        menuOverlay.classList.add('hidden');
        burgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    });

    // --- PAGINATION DES CAMPAGNES ---
    const campaignGridContainer = document.getElementById('campaign-grid-container');
    const campaignRows = campaignGridContainer ? campaignGridContainer.querySelectorAll('div.grid.grid-cols-1') : [];
    const campaignPrev = document.getElementById('campaign-prev');
    const campaignNext = document.getElementById('campaign-next');
    const campaignCurrent = document.getElementById('campaign-page-current');
    const campaignTotal = document.getElementById('campaign-page-total');

    if (campaignRows.length) {
        const rowsPerPage = 3;
        const totalPages = Math.ceil(campaignRows.length / rowsPerPage);
        let currentPage = 1;

        const updateCampaignPagination = (page) => {
            currentPage = page;
            campaignRows.forEach((row, index) => {
                const pageIndex = Math.floor(index / rowsPerPage) + 1;
                row.classList.toggle('hidden', pageIndex !== currentPage);
            });

            if (campaignCurrent) campaignCurrent.textContent = currentPage;
            if (campaignTotal) campaignTotal.textContent = totalPages;
            if (campaignPrev) campaignPrev.disabled = currentPage === 1;
            if (campaignNext) campaignNext.disabled = currentPage === totalPages;
        };

        campaignPrev?.addEventListener('click', () => updateCampaignPagination(Math.max(1, currentPage - 1)));
        campaignNext?.addEventListener('click', () => updateCampaignPagination(Math.min(totalPages, currentPage + 1)));

        updateCampaignPagination(1);
    }

    // --- LIEN ACTIF AUTOMATIQUE (DESKTOP & MOBILE) ---
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    // On sélectionne les deux types de liens
    const allNavLinks = document.querySelectorAll('.nav-item, .mobile-nav-item');

    allNavLinks.forEach(link => {
        const linkPath = link.getAttribute('href');

        if (linkPath === currentPath) {
            // Style commun (couleur verte)
            link.classList.remove('text-[#0A1F4D]');
            link.classList.add('text-[#12842D]');

            // Style spécifique au Desktop (la barre soulignée "after")
            if (link.classList.contains('nav-item')) {
                link.classList.remove('after:w-0');
                link.classList.add('after:w-full');
            }

            // Style spécifique au Mobile (optionnel : mettre un fond léger par exemple)
            if (link.classList.contains('mobile-nav-item')) {
                link.classList.add('bg-green-50');
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = { threshold: 0.2 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Révéler le header
                document.querySelector('.section-header').classList.remove('opacity-0', 'translate-y-10');

                // Animer les compteurs
                const counters = entry.target.querySelectorAll('.count');
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // 2 secondes
                    const step = target / (duration / 16);

                    let current = 0;
                    const update = () => {
                        current += step;
                        if (current < target) {
                            counter.innerText = Math.floor(current).toLocaleString();
                            requestAnimationFrame(update);
                        } else {
                            counter.innerText = target.toLocaleString();
                        }
                    };
                    update();
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observer.observe(document.querySelector('.stat-card').closest('section'));
});



document.getElementById('whatsappForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // 1. Récupération du numéro de téléphone (Format international sans +)
    const phone = "2290165006505";

    // 2. Récupération des valeurs du formulaire
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const email = document.getElementById('email').value;
    const objet = document.getElementById('objet').value;
    const message = document.getElementById('message').value;

    // 3. Construction du message formaté
    const text = `*Nouveau Soutien - ASSOVIE*%0A%0A` +
        `*Nom:* ${nom}%0A` +
        `*Prénom:* ${prenom}%0A` +
        `*Email:* ${email}%0A` +
        `*Objet:* ${objet}%0A%0A` +
        `*Message:*%0A${message}`;

    // 4. Création du lien WhatsApp
    const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

    // 5. Ouverture dans un nouvel onglet
    window.open(whatsappUrl, '_blank');
});









