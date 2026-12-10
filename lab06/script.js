(() => {
    const THEME_KEY = 'lab6-gallery-theme';
    const root = document.documentElement;

    // 1. Theme Toggle (Dark / Light + localStorage + prefers-color-scheme)
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        if (isDark) {
            root.setAttribute('data-theme', 'dark');
            if (themeIcon) themeIcon.textContent = '☀️';
            if (themeText) themeText.textContent = 'Light';
        } else {
            root.removeAttribute('data-theme');
            if (themeIcon) themeIcon.textContent = '🌙';
            if (themeText) themeText.textContent = 'Dark';
        }
        try {
            localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
        } catch (_) {
            // Storage хязгаарлагдсан үед алдаа гаргахгүй
        }
    }

    let initialTheme = 'light';
    try {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === 'dark' || saved === 'light') {
            initialTheme = saved;
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            initialTheme = 'dark';
        }
    } catch (_) {
        initialTheme = 'light';
    }
    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentIsDark = root.getAttribute('data-theme') === 'dark';
            applyTheme(currentIsDark ? 'light' : 'dark');
        });
    }

    // 2. 3D Flip Card Controls (Нэг карт болон бүх картыг эргүүлэх)
    const cards = Array.from(document.querySelectorAll('.flip-card'));
    const flipAllBtn = document.getElementById('flipAllBtn');
    const flipAllText = document.getElementById('flipAllText');

    function syncFlipAllState() {
        if (!flipAllBtn || cards.length === 0) return;
        const allFlipped = cards.every((card) => card.classList.contains('is-flipped'));
        flipAllBtn.setAttribute('aria-pressed', String(allFlipped));
        if (flipAllText) {
            flipAllText.textContent = allFlipped ? 'Бүгдийг буцаах' : 'Бүгдийг эргүүлэх';
        }
    }

    cards.forEach((card) => {
        const flipButtons = card.querySelectorAll('.btn-flip');
        flipButtons.forEach((btn) => {
            btn.addEventListener('click', (event) => {
                event.stopPropagation();
                card.classList.toggle('is-flipped');
                syncFlipAllState();
            });
        });
    });

    if (flipAllBtn) {
        flipAllBtn.addEventListener('click', () => {
            const shouldFlipAll = !cards.every((card) => card.classList.contains('is-flipped'));
            cards.forEach((card) => {
                card.classList.toggle('is-flipped', shouldFlipAll);
            });
            syncFlipAllState();
        });
    }

    // Зураг олдохгүй үед хоосон хайрцаг харагдуулахгүй тулд зөөлөн placeholder харуулах
    document.querySelectorAll('.card-media img').forEach((img) => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            const parent = img.parentElement;
            if (parent && !parent.querySelector('.img-fallback')) {
                const fallback = document.createElement('div');
                fallback.className = 'img-fallback';
                fallback.style.cssText =
                    'height:100%;display:flex;align-items:center;justify-content:center;padding:16px;text-align:center;font-size:13px;color:var(--text-muted);';
                fallback.textContent = `Зургийн файл хүлээгдэж байна: ${img.getAttribute('src')}`;
                parent.prepend(fallback);
            }
        });
    });
})();