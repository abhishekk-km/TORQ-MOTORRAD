// ============================================================================
// Team MOTORRAD | Bajaj TORQ Campus Challenge 2026
// Interactive JavaScript - Charts, Animations, and Dynamic Content
// ============================================================================

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navigation active state on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ============================================================================
// CHART 1: Anthropometric Percentile Comparison
// ============================================================================
const percentileCtx = document.getElementById('percentileChart');
if (percentileCtx) {
    new Chart(percentileCtx, {
        type: 'bar',
        data: {
            labels: ['F 5th', 'F 50th', 'F 95th', 'M 5th', 'M 50th', 'M 95th'],
            datasets: [
                {
                    label: 'Stature (cm)',
                    data: [148, 155, 163, 158, 169, 183],
                    backgroundColor: 'rgba(233, 69, 96, 0.8)',
                    borderColor: 'rgba(233, 69, 96, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Inseam/Crotch Height (cm)',
                    data: [63, 67, 73, 69, 78, 86],
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Knee Height (cm)',
                    data: [42, 45, 48, 49, 55, 60],
                    backgroundColor: 'rgba(0, 184, 148, 0.8)',
                    borderColor: 'rgba(0, 184, 148, 1)',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Anthropometric Data: Indian Riders by Percentile',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        footer: function(context) {
                            if (context[0].dataIndex === 0) {
                                return 'Critical: -130mm ground reach deficit';
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Measurement (cm)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Rider Percentile (F=Female, M=Male)'
                    }
                }
            }
        }
    });
}

// ============================================================================
// CHART 2: Seat Height Reach Analysis
// ============================================================================
const seatReachCtx = document.getElementById('seatReachChart');
if (seatReachCtx) {
    new Chart(seatReachCtx, {
        type: 'line',
        data: {
            labels: ['F 5th', 'F 25th', 'F 50th', 'M 5th', 'M 50th', 'M 95th'],
            datasets: [
                {
                    label: 'Baseline (MR1=912mm)',
                    data: [-130, -85, -65, -70, 0, 75],
                    borderColor: 'rgba(214, 48, 49, 1)',
                    backgroundColor: 'rgba(214, 48, 49, 0.1)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'With Tri-Modal System',
                    data: [-65, -40, -19, -26, 42, 115],
                    borderColor: 'rgba(0, 184, 148, 1)',
                    backgroundColor: 'rgba(0, 184, 148, 0.1)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Ground Reach Gap: Before vs After Intervention',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true,
                    position: 'bottom'
                },
                annotation: {
                    annotations: {
                        line1: {
                            type: 'line',
                            yMin: 0,
                            yMax: 0,
                            borderColor: 'rgba(0, 0, 0, 0.3)',
                            borderWidth: 2,
                            borderDash: [6, 6],
                            label: {
                                display: true,
                                content: 'Zero Gap (Ideal)',
                                position: 'end'
                            }
                        },
                        line2: {
                            type: 'line',
                            yMin: -100,
                            yMax: -100,
                            borderColor: 'rgba(214, 48, 49, 0.5)',
                            borderWidth: 2,
                            borderDash: [6, 6],
                            label: {
                                display: true,
                                content: 'Critical Threshold',
                                position: 'start'
                            }
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Ground Reach Gap (mm)'
                    },
                    grid: {
                        color: function(context) {
                            if (context.tick.value === 0) {
                                return 'rgba(0, 0, 0, 0.3)';
                            }
                            return 'rgba(0, 0, 0, 0.1)';
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Rider Segment'
                    }
                }
            }
        }
    });
}

// ============================================================================
// Intersection Observer for Animations
// ============================================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.problem-card, .solution-card, .method-card, .mbd-card, .tech-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// ============================================================================
// Number Counter Animation
// ============================================================================
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = entry.target;
            const target = parseInt(number.textContent.replace(/[^0-9]/g, ''));
            if (target) {
                animateNumber(number, target);
            }
            statsObserver.unobserve(number);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number, .achievement-number, .metric-value').forEach(el => {
    statsObserver.observe(el);
});

// ============================================================================
// Dynamic Video Player Controls
// ============================================================================
(function() {
    const video = document.getElementById('cad-animation');
    const overlay = document.getElementById('videoOverlay');
    const playBtn = document.getElementById('playBtn');
    const ctrlPlayPause = document.getElementById('ctrlPlayPause');
    const ctrlMute = document.getElementById('ctrlMute');
    const ctrlFullscreen = document.getElementById('ctrlFullscreen');
    const progressBar = document.getElementById('progressBar');
    const progressFill = document.getElementById('progressFill');
    const progressThumb = document.getElementById('progressThumb');
    const ctrlTime = document.getElementById('ctrlTime');
    const customControls = document.getElementById('customControls');
    const videoWrapper = document.getElementById('videoWrapper');

    if (!video) return;

    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function updateProgress() {
        if (!video.duration) return;
        const pct = (video.currentTime / video.duration) * 100;
        if (progressFill) progressFill.style.width = pct + '%';
        if (progressThumb) progressThumb.style.left = pct + '%';
        if (ctrlTime) ctrlTime.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    }

    function togglePlay() {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    }

    function syncPlayPauseIcons() {
        if (!ctrlPlayPause) return;
        const playIcon = ctrlPlayPause.querySelector('.play-icon');
        const pauseIcon = ctrlPlayPause.querySelector('.pause-icon');
        if (video.paused) {
            if (playIcon) playIcon.style.display = '';
            if (pauseIcon) pauseIcon.style.display = 'none';
        } else {
            if (playIcon) playIcon.style.display = 'none';
            if (pauseIcon) pauseIcon.style.display = '';
        }
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            this.style.opacity = '0';
            this.style.pointerEvents = 'none';
            setTimeout(() => { this.style.display = 'none'; }, 300);
            video.play();
        });
    }

    if (ctrlPlayPause) ctrlPlayPause.addEventListener('click', togglePlay);
    if (playBtn) playBtn.addEventListener('click', togglePlay);

    video.addEventListener('play', function() {
        syncPlayPauseIcons();
        if (overlay) overlay.style.display = 'none';
        if (customControls) customControls.classList.add('visible');
    });
    video.addEventListener('pause', function() {
        syncPlayPauseIcons();
    });
    video.addEventListener('ended', function() {
        syncPlayPauseIcons();
        if (overlay) {
            overlay.style.display = 'flex';
            overlay.style.opacity = '1';
            overlay.style.pointerEvents = '';
        }
    });
    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', updateProgress);

    // Progress bar seek
    if (progressBar) {
        progressBar.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            video.currentTime = pct * video.duration;
        });
    }

    // Mute
    if (ctrlMute) {
        ctrlMute.addEventListener('click', function() {
            video.muted = !video.muted;
            this.style.opacity = video.muted ? '0.4' : '1';
        });
    }

    // Fullscreen
    if (ctrlFullscreen) {
        ctrlFullscreen.addEventListener('click', function() {
            if (videoWrapper) {
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                } else {
                    videoWrapper.requestFullscreen();
                }
            }
        });
    }

    // Show/hide controls on hover
    if (videoWrapper) {
        videoWrapper.addEventListener('mouseenter', function() {
            if (customControls && !video.paused) customControls.classList.add('visible');
        });
        videoWrapper.addEventListener('mouseleave', function() {
            if (customControls) customControls.classList.remove('visible');
        });
    }
})();

// ============================================================================
// Dynamic Table Highlighting
// ============================================================================
document.querySelectorAll('table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'rgba(233, 69, 96, 0.05)';
        this.style.transform = 'scale(1.01)';
        this.style.transition = 'all 0.2s ease';
    });
    
    row.addEventListener('mouseleave', function() {
        if (!this.classList.contains('critical-row')) {
            this.style.backgroundColor = '';
        }
        this.style.transform = 'scale(1)';
    });
});

// ============================================================================
// Copy Citation on Click
// ============================================================================
document.querySelectorAll('.citation-item').forEach(item => {
    item.addEventListener('click', function() {
        const text = this.querySelector('.citation-text').textContent;
        navigator.clipboard.writeText(text).then(() => {
            const notification = document.createElement('div');
            notification.textContent = 'Citation copied to clipboard!';
            notification.style.cssText = `
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                background: #00b894;
                color: white;
                padding: 1rem 2rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideIn 0.3s ease-out;
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }, 2000);
        });
    });
    
    item.style.cursor = 'pointer';
    item.title = 'Click to copy citation';
});

// ============================================================================
// Parallax Effect for Hero Section
// ============================================================================
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const scrolled = window.scrollY;
        heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
        heroContent.style.opacity = 1 - (scrolled / 800);
    }
});

// ============================================================================
// Dynamic Requirements Progress
// ============================================================================
document.querySelectorAll('.req-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
    item.style.animation = 'fadeInUp 0.6s ease-out forwards';
});

// ============================================================================
// Print-Friendly View
// ============================================================================
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.style.display = 'none';
    });
});

window.addEventListener('afterprint', () => {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.style.display = '';
    });
});

// ============================================================================
// Lazy Loading for Images
// ============================================================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================================================
// WORKBOOK CHARTS — MCDM, ML, MONTE CARLO, CLUSTER, FEA
// ============================================================================

// --- MCDM Grouped Bar Chart ---
const mcdmCtx = document.getElementById('mcdmGroupedChart');
if (mcdmCtx) {
    new Chart(mcdmCtx, {
        type: 'bar',
        data: {
            labels: ['Taper Seat', 'Drop Rail', 'Eccentric Cam', 'Combined System'],
            datasets: [
                { label: 'TOPSIS Score', data: [0.4441, 0.4918, 0.4192, 0.5933], backgroundColor: 'rgba(233,69,96,0.85)', borderColor: '#e94560', borderWidth: 2 },
                { label: 'GRA Grade', data: [0.6619, 0.4550, 0.6485, 0.7067], backgroundColor: 'rgba(102,126,234,0.85)', borderColor: '#667eea', borderWidth: 2 },
                { label: 'VIKOR Q (lower=better)', data: [0.5779, 0.6667, 0.5300, 0.0], backgroundColor: 'rgba(245,166,35,0.85)', borderColor: '#f5a623', borderWidth: 2 },
                { label: 'Ensemble Score', data: [0.6605, 0.5569, 0.6551, 1.0], backgroundColor: 'rgba(0,184,148,0.85)', borderColor: '#00b894', borderWidth: 2 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: { display: true, text: 'MCDM Composite Scores — All Alternatives', font: { size: 15, weight: 'bold' } },
                legend: { display: true, position: 'bottom' },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { beginAtZero: true, max: 1.1, title: { display: true, text: 'Score / Grade' } },
                x: { title: { display: true, text: 'Design Alternative' } }
            },
            animation: {
                delay: (context) => context.dataIndex * 80
            }
        }
    });
}

// --- AHP Criteria Weights Doughnut ---
const ahpCtx = document.getElementById('ahpWeightsChart');
if (ahpCtx) {
    new Chart(ahpCtx, {
        type: 'doughnut',
        data: {
            labels: ['Gap Reduction (33.9%)', 'Reversibility (20.2%)', 'Coverage (20.2%)', 'Cost (11.8%)', 'Weight Added (6.9%)', 'Complexity (6.9%)'],
            datasets: [{
                data: [0.3386, 0.2024, 0.2024, 0.118, 0.0693, 0.0693],
                backgroundColor: ['#e94560','#667eea','#00b894','#f5a623','#a29bfe','#fd79a8'],
                borderWidth: 2,
                borderColor: '#0d0d1a'
            }]
        },
        options: {
            responsive: true,
            cutout: '60%',
            plugins: {
                legend: { position: 'bottom', labels: { font: { size: 10 }, boxWidth: 12 } },
                tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${(ctx.raw*100).toFixed(1)}%` } }
            },
            animation: { animateRotate: true, duration: 1200 }
        }
    });
}

// --- ML Model Performance ---
const mlCtx = document.getElementById('mlPerformanceChart');
if (mlCtx) {
    new Chart(mlCtx, {
        type: 'bar',
        data: {
            labels: ['Linear Regression', 'Ridge Regression', 'Random Forest', 'Gradient Boosting'],
            datasets: [
                { label: 'Train R²', data: [0.99022, 0.9728, 0.9997, 0.99823], backgroundColor: 'rgba(0,184,148,0.85)', borderColor: '#00b894', borderWidth: 2 },
                { label: 'CV R² (5-fold)', data: [0.999
,0.99827
, 0.9818
, 0.9866], backgroundColor: 'rgba(102,126,234,0.75)', borderColor: '#667eea', borderWidth: 2 },
                { label: 'RMSE (mm, ×0.01 scale)', data: [0.0024, 0.56, 0.01, 0.26].map(v => v/10), backgroundColor: 'rgba(233,69,96,0.75)', borderColor: '#e94560', borderWidth: 2 }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'ML Model Performance Comparison', font: { size: 15, weight: 'bold' } },
                legend: { position: 'bottom' },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { beginAtZero: true, max: 1.05, title: { display: true, text: 'R² / Scaled RMSE' } }
            },
            animation: { delay: ctx => ctx.dataIndex * 100 }
        }
    });
}

// --- Feature Importance Horizontal Bar ---
const fiCtx = document.getElementById('featureImportanceChart');
if (fiCtx) {
    new Chart(fiCtx, {
        type: 'bar',
        data: {
            labels: ['Crotch Height', 'Weight', 'Stature'],
            datasets: [{
                label: 'Feature Importance (%)',
                data: [99.5, 0.2, 0.3],
                backgroundColor: ['#e94560','#f5a623','#667eea'],
                borderWidth: 0,
                borderRadius: 6
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                title: { display: true, text: 'Random Forest Feature Importance', font: { size: 14, weight: 'bold' } },
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => ` ${ctx.raw}%` } }
            },
            scales: {
                x: { max: 105, title: { display: true, text: 'Importance (%)' } }
            },
            animation: { delay: ctx => ctx.dataIndex * 150 }
        }
    });
}

// --- Monte Carlo Percentile Distribution ---
const mcCtx = document.getElementById('monteCarloChart');
if (mcCtx) {
    new Chart(mcCtx, {
        type: 'line',
        data: {
            labels: ['P2','P5','P25','P50','P75','P95','P97'],
            datasets: [
                {
                    label: 'Female 5th %ile Gap (mm) — Pre',
                    data: [-57.6,-56.3,-51.6,-48.1,-44.5,-39.6,-38.3],
                    borderColor: '#e94560', backgroundColor: 'rgba(233,69,96,0.12)',
                    fill: true, tension: 0.4, pointRadius: 5, borderWidth: 3
                },
                {
                    label: 'Female 50th %ile Gap (mm) — Post',
                    data: [7.4,8.7,13.4,16.9,20.5,25.4,26.7],
                    borderColor: '#00b894', backgroundColor: 'rgba(0,184,148,0.12)',
                    fill: true, tension: 0.4, pointRadius: 5, borderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Monte Carlo Gap Distribution (n=5,000)', font: { size: 15, weight: 'bold' } },
                legend: { position: 'bottom' },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { title: { display: true, text: 'Gap (mm)' } },
                x: { title: { display: true, text: 'Percentile' } }
            },
            animation: { duration: 1400 }
        }
    });
}

// --- Gap Profile Before & After ---
const gpCtx = document.getElementById('gapProfileChart');
if (gpCtx) {
    new Chart(gpCtx, {
        type: 'bar',
        data: {
            labels: ['F 5th', 'F 50th', 'F 95th', 'M 5th', 'M 50th', 'M 95th'],
            datasets: [
                { label: 'Baseline Gap (mm)', data: [-130,-65,10,-70,0,75], backgroundColor: 'rgba(233,69,96,0.85)', borderRadius: 4 },
                { label: 'After Intervention (mm)', data: [-65,-19,10,-26,36,75], backgroundColor: 'rgba(0,184,148,0.85)', borderRadius: 4 }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Ground Reach Gap: Before vs After', font: { size: 15, weight: 'bold' } },
                legend: { position: 'bottom' },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { title: { display: true, text: 'Gap (mm) — positive = surplus' } }
            },
            animation: { delay: ctx => ctx.dataIndex * 60 }
        }
    });
}

// --- Cluster Profiles Bubble/Bar Chart ---
const clCtx = document.getElementById('clusterChart');
if (clCtx) {
    new Chart(clCtx, {
        type: 'bar',
        data: {
            labels: ['Cluster 1', 'Cluster 2', 'Cluster 3', 'Cluster 4'],
            datasets: [
                { label: 'Avg Stature (cm)', data: [171.9,154.8,168.4,155.4], backgroundColor: 'rgba(102,126,234,0.85)', borderRadius: 4 },
                { label: 'Avg Crotch Height (cm)', data: [79.0,64.1,77.8,63.1], backgroundColor: 'rgba(0,184,148,0.85)', borderRadius: 4 },
                { label: 'Avg Weight (kg)', data: [60.4,62.5,78.8,48.3], backgroundColor: 'rgba(245,166,35,0.85)', borderRadius: 4 },
                { label: 'Avg Gap Magnitude (mm÷10)', data: [12.21,27.12,13.42,28.09], backgroundColor: 'rgba(233,69,96,0.85)', borderRadius: 4 }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'K-Means Cluster Profiles (k=4) — Rider Segmentation', font: { size: 15, weight: 'bold' } },
                legend: { position: 'bottom' },
                tooltip: {
                    mode: 'index', intersect: false,
                    callbacks: {
                        afterBody: (ctx) => {
                            if (ctx[0]) return ['Note: Gap shown as mm÷10 for scale'];
                        }
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, title: { display: true, text: 'Value (cm / kg / mm÷10)' } }
            },
            animation: { delay: ctx => ctx.dataIndex * 80 }
        }
    });
}

// --- Load Distribution Chart (FEA section) ---
const ldCtx = document.getElementById('loadDistChart');
if (ldCtx) {
    new Chart(ldCtx, {
        type: 'bar',
        data: {
            labels: ['Taper Foam\n(Saddle)', 'Drop Rail\n(Chassis)', 'Eccentric Cam\n(Suspension)'],
            datasets: [{
                label: 'Height Gain per Intervention (mm)',
                data: [20, 46, 16],
                backgroundColor: ['#667eea','#f5a623','#e94560'],
                borderWidth: 0,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Height Reduction per Intervention (mm)', font: { size: 14, weight: 'bold' } },
                legend: { display: false },
                datalabels: { display: false }
            },
            scales: {
                y: { beginAtZero: true, max: 55, title: { display: true, text: 'mm' } }
            },
            animation: { delay: ctx => ctx.dataIndex * 150 }
        }
    });
}

// --- Risk Radar Chart ---
const rrCtx = document.getElementById('riskRadarChart');
if (rrCtx) {
    new Chart(rrCtx, {
        type: 'radar',
        data: {
            labels: ['Ground Reach\nImprovement', 'Stability\nScore', 'Ergonomic\nComfort', 'Manufacturability', 'Cost Efficiency', 'Rider Coverage'],
            datasets: [
                { label: 'Baseline (No Intervention)', data: [20, 30, 50, 80, 90, 35], borderColor: '#e94560', backgroundColor: 'rgba(233,69,96,0.15)', pointBackgroundColor: '#e94560', borderWidth: 2 },
                { label: 'Combined Tri-Modal System', data: [90, 85, 88, 75, 82, 95], borderColor: '#00b894', backgroundColor: 'rgba(0,184,148,0.15)', pointBackgroundColor: '#00b894', borderWidth: 2 }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'System Performance Radar', font: { size: 14, weight: 'bold' } },
                legend: { position: 'bottom' }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { stepSize: 20 },
                    pointLabels: { font: { size: 10 } }
                }
            },
            animation: { duration: 1500 }
        }
    });
}

// ============================================================================
// Scroll-triggered chart animation (re-trigger on scroll into view)
// ============================================================================
const chartIds = ['mcdmGroupedChart','ahpWeightsChart','mlPerformanceChart','featureImportanceChart','monteCarloChart','gapProfileChart','clusterChart','loadDistChart','riskRadarChart'];
const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const chartInstance = Chart.getChart(entry.target);
            if (chartInstance) {
                chartInstance.reset();
                chartInstance.update('active');
            }
            chartObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

chartIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) chartObserver.observe(el);
});

// ============================================================================

console.log('%cTeam MOTORRAD', 'font-size: 2rem; font-weight: bold; color: #e94560;');
console.log('%cBajaj TORQ Campus Challenge 2026', 'font-size: 1rem; color: #667eea;');
console.log('%cProblem Statement 3: Ground Reach Solutions', 'font-size: 0.9rem; color: #636e72;');
console.log('%c\nAdvanced Analytics Employed:', 'font-weight: bold; color: #00b894;');
console.log('• TOPSIS, GRA, VIKOR, AHP (MCDM)');
console.log('• Machine Learning (4 models)');
console.log('• Genetic Algorithm Optimization');
console.log('• Monte Carlo Simulation (10,000 iterations)');
console.log('• Statistical Validation (p < 0.001)');
console.log('\n%c"Engineering is not just about solving problems—it\'s about understanding the human experience."', 'font-style: italic; color: #2d3436;');

// ============================================================================
// Additional CSS Animations via JavaScript
// ============================================================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .loaded {
        animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

// ============================================================================
// Page Load Complete
// ============================================================================
window.addEventListener('load', () => {
    console.log('%c✓ Website fully loaded', 'color: #00b894; font-weight: bold;');
    
    // Remove any loading overlays
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }
});

// ============================================================================
// Performance Monitoring
// ============================================================================
if (window.performance) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    });
}
