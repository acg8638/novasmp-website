// ===== IP KOPYALA =====
function kopyalaIP() {
    const ip = 'novasmp.tnt.redstone.tr';
    
    navigator.clipboard.writeText(ip).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.textContent;
        btn.textContent = '✅ Kopyalandı!';
        btn.style.background = '#4ecdc4';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    }).catch(() => {
        alert('Sunucu IP: ' + ip);
    });
}

// ===== TEMA DEĞİŞTİR =====
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const btn = document.querySelector('.theme-toggle');
    btn.textContent = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
}

// ===== SCROLL ANİMASYONU =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// ===== SAYFA YÜKLENİNCE =====
document.addEventListener('DOMContentLoaded', function() {
    // Animasyonlu kartlar
    document.querySelectorAll('.feature-card.animate-on-scroll, .mode-card.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Canlı oyuncu sayısı simülasyonu
    let players = 1247;
    setInterval(() => {
        const change = Math.floor(Math.random() * 5) - 2;
        players = Math.max(500, players + change);
        const countEl = document.getElementById('playerCount');
        if (countEl) {
            countEl.textContent = players.toLocaleString('tr-TR') + ' Oyuncu';
        }
    }, 30000);
    
    console.log('⚡ NovaSMP Web Sitesi Yüklendi!');
    console.log('📌 IP: novasmp.tnt.redstone.tr');
    console.log('🔥 Türkiye\'nin En İyi Survival RPG Sunucusu');
    console.log('⚔️ Her yerde PvP | 💀 Yağmalama var');
});

// ===== KONSOL REKLAM =====
console.log('%c⚡ NovaSMP', 'font-size: 32px; font-weight: bold; color: #00d4ff;');
console.log('%c📌 IP: novasmp.tnt.redstone.tr', 'font-size: 18px; color: #7b2ffc;');
console.log('%c🔥 Türkiye\'nin En İyi Survival RPG Sunucusu', 'font-size: 16px; color: #8892b0;');