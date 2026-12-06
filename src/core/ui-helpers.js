/**
 * Utilitários visuais compartilhados: ícones Lucide, toasts, relógio e troca de abas.
 */
let toastTimeout = null;

function initIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function showToast(message, iconName = 'check-circle') {
    const toast = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');
    const toastIcon = document.getElementById('toastIcon');

    if (!toast || !toastText) return;

    toastText.textContent = message;
    if (toastIcon && window.lucide) {
        toastIcon.setAttribute('data-lucide', iconName);
        initIcons();
    }

    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

function updateClock() {
    const clockEl = document.getElementById('statusClock');
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}`;
}

function switchMainTab(tabId, btnEl) {
    playSound('click');
    state.currentTab = tabId;

    document.querySelectorAll('.tab-view').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));

    const targetTab = document.getElementById(tabId);
    if (targetTab) targetTab.classList.add('active');
    if (btnEl) btnEl.classList.add('active');
}
