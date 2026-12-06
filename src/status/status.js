/**
 * Aba Status: simulação do espectro de frequências ao vivo e leitura de dB.
 */
let statusSpectrumInterval = null;

function initStatusSpectrum() {
    const eqContainer = document.getElementById('eqBarsLive');
    if (!eqContainer) return;
    eqContainer.innerHTML = '';
    const barCount = 18;

    for (let i = 0; i < barCount; i++) {
        const bar = document.createElement('div');
        bar.className = 'eq-bar-live';
        bar.style.height = `${Math.floor(Math.random() * 40 + 10)}px`;
        eqContainer.appendChild(bar);
    }

    if (statusSpectrumInterval) clearInterval(statusSpectrumInterval);
    statusSpectrumInterval = setInterval(() => {
        const bars = eqContainer.querySelectorAll('.eq-bar-live');
        bars.forEach((bar, idx) => {
            const height = Math.floor(Math.sin(Date.now() * 0.005 + idx) * 22 + 28);
            bar.style.height = `${Math.max(6, height)}px`;
        });

        const dbEl = document.getElementById('statusDbVal');
        if (dbEl && Math.random() > 0.6) {
            const jitter = Math.floor(52 + Math.random() * 6);
            dbEl.textContent = `${jitter} dB`;
        }
    }, 180);
}
