/* --- SHARED PORTFOLIO UTILITIES --- */
(function () {
    const ICONS = {
        facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.15 5.96C15.21 5.96 16.12 6.04 16.38 6.07V8.7H14.85C13.63 8.7 13.39 9.28 13.39 10.13V12.06H16.31L15.84 14.96H13.39V21.96C18.17 21.21 21.83 17.06 21.83 12.06C21.83 6.53 17.33 2.04 12 2.04Z"/></svg>',
        whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
        email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
        resume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>'
    };

    window.AZY_ICONS = ICONS;

    window.hideIntroLoader = function (delayMs) {
        const intro = document.getElementById('intro-layer');
        if (!intro) return;

        let alreadySeen = false;
        try {
            alreadySeen = sessionStorage.getItem('azy_intro_seen') === '1';
            sessionStorage.setItem('azy_intro_seen', '1');
        } catch (e) {
            alreadySeen = false;
        }

        if (alreadySeen || document.documentElement.classList.contains('skip-intro')) {
            intro.style.display = 'none';
            return;
        }

        setTimeout(() => {
            intro.style.opacity = '0';
            intro.style.pointerEvents = 'none';
            setTimeout(() => { intro.style.display = 'none'; }, 500);
        }, typeof delayMs === 'number' ? delayMs : 450);
    };

    window.populateProfileMenu = function (data) {
        const popup = document.getElementById('profile-popup');
        if (!popup || !data || !data.footer || !data.footer.links) return;

        const links = data.footer.links;
        const items = [];

        if (links.facebook) {
            items.push(`<a href="${links.facebook}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.facebook} Facebook</a>`);
        }
        if (links.whatsapp) {
            items.push(`<a href="${links.whatsapp}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.whatsapp} WhatsApp</a>`);
        }
        if (links.email) {
            items.push(`<button type="button" class="popup-item" onclick="copyEmail('${links.email}')">${ICONS.email} Email Me</button>`);
        }
        if (links.resumePdf) {
            items.push(`<a href="${links.resumePdf}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.resume} Resume (PDF)</a>`);
        }
        if (links.linkedin) {
            items.push(`<a href="${links.linkedin}" target="_blank" rel="noopener noreferrer" class="popup-item">${ICONS.linkedin} LinkedIn</a>`);
        }

        popup.innerHTML = items.join('');
    };

    window.toggleProfileMenu = function (e) {
        if (e) e.stopPropagation();
        const popup = document.getElementById('profile-popup');
        const trigger = document.getElementById('profile-trigger');
        if (!popup) return;
        const isOpen = popup.classList.toggle('active');
        if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
    };

    window.closeProfileMenu = function () {
        const popup = document.getElementById('profile-popup');
        const trigger = document.getElementById('profile-trigger');
        if (popup && popup.classList.contains('active')) {
            popup.classList.remove('active');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
    };

    window.copyEmail = function (email) {
        const showToast = () => {
            const toast = document.getElementById('toast');
            if (!toast) return;
            toast.classList.add('show');
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 3000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(showToast).catch(() => {
                fallbackCopy(email);
                showToast();
            });
        } else {
            fallbackCopy(email);
            showToast();
        }
        window.closeProfileMenu();
    };

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
    }

    window.bindBubbleButtons = function (root) {
        const scope = root || document;
        scope.querySelectorAll('.bubble-btn').forEach(btn => {
            if (btn.dataset.bubbleBound === '1') return;
            btn.dataset.bubbleBound = '1';
            btn.addEventListener('mousemove', function (e) {
                const rect = this.getBoundingClientRect();
                this.style.setProperty('--x', (e.clientX - rect.left) + 'px');
                this.style.setProperty('--y', (e.clientY - rect.top) + 'px');
            });
        });
    };

    document.addEventListener('click', (e) => {
        const popup = document.getElementById('profile-popup');
        const trigger = document.getElementById('profile-trigger');
        if (popup && popup.classList.contains('active') && !popup.contains(e.target) && (!trigger || !trigger.contains(e.target))) {
            window.closeProfileMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closeProfileMenu();
    });

    document.addEventListener('DOMContentLoaded', () => {
        window.bindBubbleButtons(document);
    });
})();
