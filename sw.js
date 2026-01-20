/**
 * Service Worker لتطبيق دهبك PWA
 * يوفر:
 * - عمل التطبيق بدون إنترنت
 * - تحميل أسرع
 * - تخزين مؤقت ذكي
 */

const CACHE_NAME = 'dahabak-v1';
const RUNTIME_CACHE = 'dahabak-runtime';
const URLS_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json'
];

/**
 * حدث التثبيت - تخزين الملفات الأساسية
 */
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(URLS_TO_CACHE).catch((error) => {
                console.warn('تم تخزين بعض الملفات بنجاح، قد تكون هناك ملفات لم تتمكن من التحميل:', error);
                return Promise.resolve();
            });
        }).then(() => {
            // فرض تفعيل Service Worker الجديد فوراً
            return self.skipWaiting();
        })
    );
});

/**
 * حدث التفعيل - تنظيف الـ Caches القديمة
 */
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
                        console.log('حذف cache قديم:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            // السيطرة على جميع الصفحات فوراً
            return self.clients.claim();
        })
    );
});

/**
 * حدث الرسالة - معالجة أوامر من الصفحة
 */
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

/**
 * معالجة الطلبات - استراتيجية Stale While Revalidate
 */
self.addEventListener('fetch', (event) => {
    const { request } = event;

    // فقط معالجة طلبات GET
    if (request.method !== 'GET') {
        return;
    }

    // معالجة مختلفة حسب نوع المورد
    if (request.destination === 'image') {
        // صور: استرجع من الـ cache أولاً
        event.respondWith(cacheImages(request));
    } else if (request.destination === 'style' || request.destination === 'script') {
        // ملفات CSS و JS: استرجع من الـ cache مع تحديث من الإنترنت
        event.respondWith(cacheFirst(request));
    } else {
        // باقي الملفات: جرب الإنترنت أولاً، ثم الـ cache
        event.respondWith(networkFirst(request));
    }
});

/**
 * استراتيجية Network First
 * جرب الإنترنت أولاً، ثم الـ cache
 */
async function networkFirst(request) {
    try {
        const response = await fetch(request);

        // إذا كانت الاستجابة جيدة، احفظها
        if (response && response.status === 200) {
            const cache = await caches.open(RUNTIME_CACHE);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        // إذا فشل الإنترنت، جرب الـ cache
        const cached = await caches.match(request);
        if (cached) {
            return cached;
        }

        // إذا لم يكن موجوداً في الـ cache، أرجع صفحة خطأ
        return new Response('بدون اتصال إنترنت ولا نسخة محفوظة', {
            status: 503,
            statusText: 'Service Unavailable'
        });
    }
}

/**
 * استراتيجية Cache First
 * استرجع من الـ cache أولاً، ثم جرب الإنترنت
 */
async function cacheFirst(request) {
    const cached = await caches.match(request);
    
    if (cached) {
        return cached;
    }

    try {
        const response = await fetch(request);

        if (response && response.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        return new Response('لا يمكن التحميل', {
            status: 503,
            statusText: 'Service Unavailable'
        });
    }
}

/**
 * استراتيجية الصور
 * استرجع من الـ cache مع تحديث من الإنترنت
 */
async function cacheImages(request) {
    const cached = await caches.match(request);

    if (cached) {
        // جدّد من الإنترنت في الخلفية
        fetch(request).then((response) => {
            if (response && response.status === 200) {
                const cache = caches.open(RUNTIME_CACHE).then((c) => {
                    c.put(request, response);
                });
            }
        }).catch(() => {
            // تجاهل أخطاء الإنترنت في الخلفية
        });

        return cached;
    }

    // إذا لم تكن مخزنة، جلب من الإنترنت
    try {
        const response = await fetch(request);

        if (response && response.status === 200) {
            const cache = await caches.open(RUNTIME_CACHE);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        // أرجع صورة وهمية بدلاً من خطأ
        return new Response(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="#f0f0f0" width="100" height="100"/></svg>',
            {
                headers: { 'Content-Type': 'image/svg+xml' }
            }
        );
    }
}