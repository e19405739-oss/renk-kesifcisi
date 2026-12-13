/**
 * Renk Keşifçisi - Uygulama Mantığı
 * Basit, modülsüz, tek dosyalık yapı.
 */

(() => {
    'use strict';

    // --- DOM Elementleri ---
    const sphere = document.getElementById('colorSphere');
    const hexEl = document.getElementById('hexValue');
    const rgbEl = document.getElementById('rgbValue');
    const hslEl = document.getElementById('hslValue');
    const copyBtns = document.querySelectorAll('.copy-btn');
    const randomBtn = document.getElementById('randomBtn');
    const saveBtn = document.getElementById('saveBtn');
    const paletteGrid = document.getElementById('paletteGrid');
    const historyList = document.getElementById('historyList');
    const emptyState = document.getElementById('emptyState');
    const clearHistoryBtn = document.getElementById('clearHistory');
    const toastContainer = document.getElementById('toastContainer');

    // --- State ---
    let currentColor = { h: 0, s: 0, l: 0 }; // HSL formatında tutulur
    let history = JSON.parse(localStorage.getItem('colorHistory_v1')) || [];

    // --- Yardımcı Fonksiyonlar ---

    /** HSL nesnesinden HEX string üretir */
    const hslToHex = (h, s, l) => {
        s /= 100; l /= 100;
        const k = n => (n + h / 30) % 12;
        const a = s * Math.min(l, 1 - l);
        const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))));
        return `#${[f(0), f(8), f(4)].map(x => x.toString(16).padStart(2, '0')).join('')}`;
    };

    /** HSL nesnesinden RGB string üretir */
    const hslToRgb = (h, s, l) => {
        const hex = hslToHex(h, s, l);
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgb(${r}, ${g}, ${b})`;
    };

    /** HSL string formatlar */
    const formatHsl = (h, s, l) => `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;

    /** Rastgele HSL rengi üretir (Estetik için S ve L kısıtlı) */
    const randomHsl = () => ({
        h: Math.random() * 360,
        s: 40 + Math.random() * 50, // %40-90 arası doygunluk
        l: 30 + Math.random() * 40  // %30-70 arası aydınlık
    });

    /** Palet hesaplamaları */
    const generatePalettes = (baseHsl) => {
        const { h, s, l } = baseHsl;
        return [
            { name: 'Komplementer', type: 'complementary', colors: [{ h: (h + 180) % 360, s, l }] },
            { name: 'Analog', type: 'analogous', colors: [
                { h: (h + 30) % 360, s, l },
                { h: (h - 30 + 360) % 360, s, l }
            ]},
            { name: 'Triadic', type: 'triadic', colors: [
                { h: (h + 120) % 360, s, l },
                { h: (h + 240) % 360, s, l }
            ]}
        ];
    };

    /** Toast bildirimi gösterir */
    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('removing');
            toast.addEventListener('transitionend', () => toast.remove());
        }, 2500);
    };

    /** Panoya kopyalama */
    const copyToClipboard = async (text, formatLabel) => {
        try {
            await navigator.clipboard.writeText(text);
            showToast(`${formatLabel} panoya kopyalandı!`);
        } catch (err) {
            // Fallback for older browsers or insecure contexts
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast(`${formatLabel} panoya kopyalandı (fallback)!`);
        }
    };

    // --- Render Fonksiyonları ---

    /** Ana renk alanını günceller */
    const renderMainColor = () => {
        const hex = hslToHex(currentColor.h, currentColor.s, currentColor.l);
        const rgb = hslToRgb(currentColor.h, currentColor.s, currentColor.l);
        const hsl = formatHsl(currentColor.h, currentColor.s, currentColor.l);

        sphere.style.background = hex;
        sphere.setAttribute('aria-label', `Mevcut renk: ${hex}, ${rgb}, ${hsl}`);
        
        hexEl.textContent = hex.toUpperCase();
        rgbEl.textContent = rgb;
        hslEl.textContent = hsl;

        // Paletleri yeniden render et
        renderPalettes();
    };

    /** Palet kartlarını oluşturur */
    const renderPalettes = () => {
        const palettes = generatePalettes(currentColor);
        paletteGrid.innerHTML = ''; // Temizle

        palettes.forEach((palette, pIndex) => {
            const card = document.createElement('article');
            card.className = 'palette-card';
            card.style.animationDelay = `${0.1 + pIndex * 0.05}s`;
            card.setAttribute('role', 'listitem');

            // Ana renk + palet renkleri gradyanı
            const mainHex = hslToHex(currentColor.h, currentColor.s, currentColor.l);
            const paletteHexes = palette.colors.map(c => hslToHex(c.h, c.s, c.l));
            
            // Gradyan yönü palet tipine göre
            let gradientCss;
            if (palette.type === 'complementary') {
                gradientCss = `linear-gradient(135deg, ${mainHex} 0%, ${paletteHexes[0]} 100%)`;
            } else {
                gradientCss = `linear-gradient(135deg, ${mainHex} 0%, ${paletteHexes.join(', ')} 100%)`;
            }

            card.innerHTML = `
                <div class="palette-swatch" style="background: ${gradientCss};"></div>
                <div class="palette-info">
                    <span class="palette-name">${palette.name}</span>
                    <span class="palette-type">${palette.type}</span>
                    ${palette.colors.map((c, i) => `
                        <span class="palette-hex" data-hex="${hslToHex(c.h, c.s, c.l).toUpperCase()}" tabindex="0" role="button" aria-label="${palette.name} rengi ${i+1}, kopyalamak için tıklayın">${hslToHex(c.h, c.s, c.l).toUpperCase()}</span>
                    `).join('')}
                </div>
            `;
            paletteGrid.appendChild(card);
        });

        // Palet hex tıklama olayları
        paletteGrid.querySelectorAll('.palette-hex').forEach(el => {
            el.addEventListener('click', () => copyToClipboard(el.dataset.hex, 'Palet HEX'));
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
        });
    };

    /** Geçmiş listesini render eder */
    const renderHistory = () => {
        historyList.innerHTML = '';
        if (history.length === 0) {
            historyList.appendChild(emptyState);
            emptyState.style.display = 'block';
            return;
        }
        emptyState.style.display = 'none';

        // En yeni en başta
        [...history].reverse().forEach(hex => {
            const item = document.createElement('button');
            item.className = 'history-item';
            item.style.background = hex;
            item.dataset.hex = hex.toUpperCase();
            item.setAttribute('aria-label', `Kaydedilmiş renk: ${hex.toUpperCase()}, yüklemek için tıklayın`);
            item.setAttribute('role', 'listitem');
            item.addEventListener('click', () => loadColorFromHex(hex));
            historyList.appendChild(item);
        });
    };

    // --- İşlemler ---

    /** Yeni rastgele renk üretir */
    const generateRandomColor = () => {
        currentColor = randomHsl();
        renderMainColor();
        // Küre animasyonu tetikle
        sphere.style.animation = 'none';
        void sphere.offsetWidth; // Reflow
        sphere.style.animation = 'pulse 3s ease-in-out infinite, float 6s ease-in-out infinite';
    };

    /** HEX string'den rengi yükler */
    const loadColorFromHex = (hex) => {
        // Basit HEX -> HSL dönüşümü (Tarayıcı computed style kullanmadan manuel hesap)
        const r = parseInt(hex.slice(1, 3), 16) / 255;
        const g = parseInt(hex.slice(3, 5), 16) / 255;
        const b = parseInt(hex.slice(5, 7), 16) / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) { h = s = 0; }
        else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h *= 60;
        }
        currentColor = { h, s: s * 100, l: l * 100 };
        renderMainColor();
        showToast('Renk geçmişten yüklendi');
    };

    /** Rengi geçmişe kaydeder */
    const saveToHistory = () => {
        const hex = hslToHex(currentColor.h, currentColor.s, currentColor.l).toUpperCase();
        if (history.includes(hex)) {
            showToast('Bu renk zaten geçmişte var', 'error');
            return;
        }
        history.unshift(hex); // En yeni en başa
        if (history.length > 20) history.pop(); // Max 20
        localStorage.setItem('colorHistory_v1', JSON.stringify(history));
        renderHistory();
        showToast('Renk küvette saklandı');
    };

    /** Geçmişi temizler */
    const clearHistory = () => {
        history = [];
        localStorage.removeItem('colorHistory_v1');
        renderHistory();
        showToast('Geçmiş temizlendi');
    };

    // --- Event Listeners ---
    
    // Kopyalama butonları
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const format = btn.dataset.format;
            let text = '';
            if (format === 'hex') text = hexEl.textContent;
            else if (format === 'rgb') text = rgbEl.textContent;
            else if (format === 'hsl') text = hslEl.textContent;
            
            copyToClipboard(text, format.toUpperCase());
            
            // Görsel geri bildirim
            btn.classList.add('copied');
            btn.querySelector('span').textContent = 'Kopyalandı!';
            setTimeout(() => {
                btn.classList.remove('copied');
                btn.querySelector('span').textContent = 'Kopyala';
            }, 1500);
        });
    });

    // Ana butonlar
    randomBtn.addEventListener('click', generateRandomColor);
    saveBtn.addEventListener('click', saveToHistory);
    clearHistoryBtn.addEventListener('click', clearHistory);

    // Klavye kısayolu (Space)
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !e.target.matches('input, textarea, button, [contenteditable]')) {
            e.preventDefault();
            generateRandomColor();
        }
    });

    // Küre tıklama -> Rastgele renk
    sphere.addEventListener('click', generateRandomColor);
    sphere.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); generateRandomColor(); } });

    // --- Başlatma ---
    const init = () => {
        // İlk yükte rastgele renk veya localStorage'dan son renk?
        // Proje "Rastgele üretim" vurgulu, başlangıçta rastgele başlasın.
        generateRandomColor();
        renderHistory();
    };

    init();

    // --- Dosya Sonu: Yıl Bilgisi ---
    // Bu dosya her yıl güncellenmiş sayılır.
    console.log(`Renk Keşifçisi v${new Date().getFullYear()} yüklendi.`);
})();
