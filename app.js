/**
 * ====================================================================
 * تطبيق دهبك - Dahabak PWA
 * أسعار الذهب والدولار في السودان
 * 
 * تطبيق ويب تقدمي محترف
 * ====================================================================
 */

class DahabakApp {
    constructor() {
        // حالة التطبيق
        this.currentPage = 'home';
        this.showSplash = true;
        this.selectedKarat = 21;
        
        // الأسعار الحالية
        this.prices = {
            usd: 62.5,
            gold21: 2850,
            gold24: 3200
        };
        
        // قائمة المتاجر الموثوقة
        this.stores = [
            {
                id: 1,
                name: 'دار الذهب الحديثة',
                location: 'الخرطوم - حي الرياض',
                phone: '+249912345678'
            },
            {
                id: 2,
                name: 'ذهب السودان',
                location: 'الخرطوم - ميدان الاستقلال',
                phone: '+249912345679'
            },
            {
                id: 3,
                name: 'محل الصادق للذهب',
                location: 'الخرطوم بحري - السوق القديم',
                phone: '+249912345680'
            },
            {
                id: 4,
                name: 'دار الذهب النوبي',
                location: 'بورتسودان - السوق الشعبي',
                phone: '+249912345681'
            },
            {
                id: 5,
                name: 'ذهب الفاروق',
                location: 'ود مدني - وسط البلد',
                phone: '+249912345682'
            }
        ];

        this.init();
    }

    /**
     * تهيئة التطبيق
     */
    init() {
        this.render();

        if (this.showSplash) {
            // عرض شاشة البداية لمدة 3 ثواني
            setTimeout(() => {
                this.showSplash = false;
                this.render();
                this.setupApp();
            }, 3000);
        } else {
            this.setupApp();
        }
    }

    /**
     * إعداد التطبيق الرئيسي
     */
    setupApp() {
        this.attachEventListeners();
        this.updateClock();
        this.updatePrices();

        // تحديث الساعة كل ثانية
        setInterval(() => this.updateClock(), 1000);

        // تحديث الأسعار كل 10 ثواني
        setInterval(() => this.updatePrices(), 10000);

        // منع التمرير الافتراضي
        document.addEventListener('touchmove', (e) => {
            if (e.target.closest('#app')) {
                return; // السماح بالتمرير داخل التطبيق
            }
            e.preventDefault();
        }, { passive: false });
    }

    /**
     * عرض الواجهة
     */
    render() {
        const app = document.getElementById('app');

        if (this.showSplash) {
            app.innerHTML = this.renderSplashScreen();
        } else {
            app.innerHTML = `
                ${this.renderNavbar()}
                <div class="container">
                    ${this.renderPages()}
                </div>
                ${this.renderFooter()}
            `;
        }
    }

    /**
     * شاشة البداية
     */
    renderSplashScreen() {
        return `
            <div class="splash-screen">
                <div class="splash-content">
                    <div class="logo-splash">
                        <svg viewBox="0 0 200 200" width="160" height="160">
                            <!-- خلفية دائرية ذهبية -->
                            <circle cx="100" cy="100" r="95" fill="url(#goldGrad)" />
                            
                            <!-- سبيكة الذهب -->
                            <g>
                                <!-- السبيكة الرئيسية -->
                                <rect x="40" y="50" width="120" height="100" rx="15" fill="#FFD700" stroke="#DAA520" stroke-width="3"/>
                                
                                <!-- تدرجات للعمق -->
                                <rect x="45" y="55" width="110" height="15" rx="8" fill="#FFED4E" opacity="0.8"/>
                                <rect x="45" y="130" width="110" height="15" rx="8" fill="#B8860B" opacity="0.6"/>
                                
                                <!-- خطوط معدنية -->
                                <line x1="50" y1="70" x2="150" y2="70" stroke="#DAA520" stroke-width="2" opacity="0.5"/>
                                <line x1="50" y1="100" x2="150" y2="100" stroke="#DAA520" stroke-width="2" opacity="0.5"/>
                                <line x1="50" y1="130" x2="150" y2="130" stroke="#DAA520" stroke-width="2" opacity="0.5"/>
                                
                                <!-- بريق ولمعان -->
                                <ellipse cx="70" cy="75" rx="15" ry="10" fill="white" opacity="0.4"/>
                                <ellipse cx="130" cy="120" rx="20" ry="12" fill="white" opacity="0.3"/>
                            </g>
                            
                            <!-- تدرج الألوان -->
                            <defs>
                                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style="stop-color:#FCD34D;stop-opacity:1" />
                                    <stop offset="50%" style="stop-color:#F59E0B;stop-opacity:1" />
                                    <stop offset="100%" style="stop-color:#D97706;stop-opacity:1" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <h1 class="splash-title">دهبك</h1>
                    <p class="splash-subtitle">أسعار الذهب والدولار</p>
                    <div class="splash-loader">
                        <div class="loader-dot"></div>
                        <div class="loader-dot"></div>
                        <div class="loader-dot"></div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * شريط التنقل
     */
    renderNavbar() {
        return `
            <nav>
                <div class="navbar-container">
                    <div class="navbar-logo">
                        <svg width="38" height="38" viewBox="0 0 200 200" style="vertical-align: middle;">
                            <circle cx="100" cy="100" r="90" fill="url(#navGold)" />
                            <rect x="55" y="60" width="90" height="80" rx="10" fill="#FFD700" stroke="#DAA520" stroke-width="2"/>
                            <rect x="60" y="65" width="80" height="12" rx="6" fill="#FFED4E" opacity="0.8"/>
                            <ellipse cx="75" cy="70" rx="10" ry="7" fill="white" opacity="0.4"/>
                            <defs>
                                <linearGradient id="navGold" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style="stop-color:#FCD34D;stop-opacity:1" />
                                    <stop offset="100%" style="stop-color:#D97706;stop-opacity:1" />
                                </linearGradient>
                            </defs>
                        </svg>
                        دهبك
                    </div>
                    <div class="nav-buttons">
                        <button class="nav-btn ${this.currentPage === 'home' ? 'active' : ''}" data-page="home" title="الرئيسية">🏠</button>
                        <button class="nav-btn ${this.currentPage === 'calculator' ? 'active' : ''}" data-page="calculator" title="حاسبة الذهب">🧮</button>
                        <button class="nav-btn ${this.currentPage === 'stores' ? 'active' : ''}" data-page="stores" title="المتاجر">🏪</button>
                    </div>
                </div>
            </nav>
        `;
    }

    /**
     * عرض الصفحات
     */
    renderPages() {
        if (this.currentPage === 'home') return this.renderHomePage();
        if (this.currentPage === 'calculator') return this.renderCalculatorPage();
        if (this.currentPage === 'stores') return this.renderStoresPage();
        return '';
    }

    /**
     * الصفحة الرئيسية
     */
    renderHomePage() {
        return `
            <div class="page active">
                <div class="glass-card clock-section">
                    <p style="color: #999; margin-bottom: 0.5rem; font-size: 1rem;">⏰ الوقت والتاريخ</p>
                    <div class="clock-display" id="clock">00:00:00</div>
                    <div class="date-display" id="date">---</div>
                </div>

                <div class="prices-grid">
                    <div class="glass-card price-card usd">
                        <span class="price-icon">💵</span>
                        <div class="price-title">سعر الدولار</div>
                        <div class="price-value" id="usd-price">${this.prices.usd}</div>
                        <div class="price-unit">جنيه سوداني</div>
                    </div>

                    <div class="glass-card price-card gold21">
                        <span class="price-icon">✨</span>
                        <div class="price-title">عيار 21</div>
                        <div class="price-value" id="gold21-price">${this.prices.gold21}</div>
                        <div class="price-unit">جنيه لكل جرام</div>
                    </div>

                    <div class="glass-card price-card gold24">
                        <span class="price-icon">👑</span>
                        <div class="price-title">عيار 24</div>
                        <div class="price-value" id="gold24-price">${this.prices.gold24}</div>
                        <div class="price-unit">جنيه لكل جرام</div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * صفحة الحاسبة
     */
    renderCalculatorPage() {
        return `
            <div class="page active">
                <div class="calculator-container">
                    <div class="glass-card">
                        <h2 style="text-align: center; color: #92400e; margin-bottom: 2.5rem; font-size: 1.8rem; font-weight: 800;">🧮 حاسبة سعر الذهب</h2>

                        <div class="form-group">
                            <label>✨ اختر عيار الذهب</label>
                            <div class="karat-buttons">
                                <button class="karat-btn active" data-karat="21" data-price="${this.prices.gold21}">
                                    ✨ عيار 21<br><small>${this.prices.gold21} ج/جرام</small>
                                </button>
                                <button class="karat-btn" data-karat="24" data-price="${this.prices.gold24}">
                                    👑 عيار 24<br><small>${this.prices.gold24} ج/جرام</small>
                                </button>
                            </div>
                        </div>

                        <form id="calculator-form">
                            <div class="form-group">
                                <label>📏 أدخل وزن الذهب (جرام)</label>
                                <input type="number" id="weight" placeholder="مثال: 5" step="0.1" min="0" inputmode="decimal" required>
                            </div>

                            <input type="hidden" id="selected-price" value="${this.prices.gold21}">

                            <button type="submit" class="btn-calculate">📊 احسب السعر الإجمالي</button>
                        </form>

                        <div id="result-container"></div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * صفحة المتاجر
     */
    renderStoresPage() {
        const storesHtml = this.stores.map((store, index) => `
            <div class="glass-card store-card" style="animation-delay: ${index * 0.1}s;">
                <div class="store-name">${store.name}</div>
                <div class="store-location">📍 ${store.location}</div>
                <a href="tel:${store.phone}" class="btn-call">📞 اتصل الآن</a>
            </div>
        `).join('');

        return `
            <div class="page active">
                <h2 class="stores-title">🏪 المتاجر الموثوقة</h2>
                <div class="stores-grid">
                    ${storesHtml}
                </div>
            </div>
        `;
    }

    /**
     * التذييل
     */
    renderFooter() {
        return `<footer><p>© 2025 تطبيق دهبك | أسعار الذهب والدولار في السودان</p></footer>`;
    }

    /**
     * تعيين مستمعي الأحداث
     */
    attachEventListeners() {
        // أزرار التنقل
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentPage = e.currentTarget.dataset.page;
                this.render();
                this.attachEventListeners();
                document.getElementById('app').scrollTop = 0;
            });
        });

        // أزرار اختيار العيار
        document.querySelectorAll('.karat-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.karat-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const price = btn.getAttribute('data-price');
                this.selectedKarat = btn.getAttribute('data-karat');
                document.getElementById('selected-price').value = price;
            });
        });

        // نموذج الحاسبة
        const form = document.getElementById('calculator-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.calculatePrice();
            });
        }
    }

    /**
     * حساب السعر الإجمالي
     */
    calculatePrice() {
        const weight = parseFloat(document.getElementById('weight').value);
        const price = parseFloat(document.getElementById('selected-price').value);

        if (weight && weight > 0 && price > 0) {
            const result = (weight * price).toFixed(2);
            const resultContainer = document.getElementById('result-container');

            resultContainer.innerHTML = `
                <div class="result-box">
                    <div style="color: #666; margin-bottom: 1rem; font-size: 1rem; font-weight: 600;">
                        ${weight} جرام × ${price} جنيه = الإجمالي
                    </div>
                    <div class="result-value">${result}</div>
                    <div style="color: #22c55e; font-size: 1.1rem; font-weight: 600;">💰 جنيه سوداني</div>
                </div>
            `;

            // تحريك إلى النتيجة
            setTimeout(() => {
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } else {
            alert('يرجى إدخال وزن صحيح أكبر من صفر');
        }
    }

    /**
     * تحديث الساعة والتاريخ
     */
    updateClock() {
        const now = new Date();
        const time = now.toLocaleTimeString('ar-SA', { hour12: false });
        const date = now.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const clockElement = document.getElementById('clock');
        const dateElement = document.getElementById('date');

        if (clockElement) clockElement.textContent = time;
        if (dateElement) dateElement.textContent = date;
    }

    /**
     * تحديث الأسعار (محاكاة)
     */
    updatePrices() {
        const usdChange = (Math.random() - 0.5) * 0.3;
        const goldChange = (Math.random() - 0.5) * 30;

        this.prices.usd = Math.max(50, parseFloat(this.prices.usd) + usdChange).toFixed(2);
        this.prices.gold21 = Math.max(2000, Math.round(parseFloat(this.prices.gold21) + goldChange));
        this.prices.gold24 = Math.max(2200, Math.round(parseFloat(this.prices.gold24) + goldChange));

        this.updatePriceDisplay();
    }

    /**
     * تحديث عرض الأسعار
     */
    updatePriceDisplay() {
        const usdElement = document.getElementById('usd-price');
        const gold21Element = document.getElementById('gold21-price');
        const gold24Element = document.getElementById('gold24-price');

        if (usdElement) usdElement.textContent = this.prices.usd;
        if (gold21Element) gold21Element.textContent = this.prices.gold21;
        if (gold24Element) gold24Element.textContent = this.prices.gold24;

        const karat21Btn = document.querySelector('[data-karat="21"]');
        const karat24Btn = document.querySelector('[data-karat="24"]');

        if (karat21Btn) {
            karat21Btn.innerHTML = `✨ عيار 21<br><small>${this.prices.gold21} ج/جرام</small>`;
            karat21Btn.setAttribute('data-price', this.prices.gold21);
        }

        if (karat24Btn) {
            karat24Btn.innerHTML = `👑 عيار 24<br><small>${this.prices.gold24} ج/جرام</small>`;
            karat24Btn.setAttribute('data-price', this.prices.gold24);
        }
    }
}

// بدء التطبيق
document.addEventListener('DOMContentLoaded', () => {
    new DahabakApp();
});