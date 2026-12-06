/**
 * Suporte à instalação PWA, guia Android/iOS e registro do Service Worker.
 */
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    console.log('PWA beforeinstallprompt capturado com sucesso!');
});

window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    showToast('AntSound instalado com sucesso na tela inicial!', 'check-circle');
});

function triggerPwaInstall() {
    playSound('click');
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                showToast('Criando atalho do AntSound...', 'download');
            }
            deferredPrompt = null;
        });
    } else {
        openInstallGuideModal();
    }
}

function openInstallGuideModal() {
    playSound('click');
    const modal = document.getElementById('installGuideModal');
    if (modal) modal.classList.add('active');
    initIcons();
}

function closeInstallGuideModal() {
    playSound('click');
    const modal = document.getElementById('installGuideModal');
    if (modal) modal.classList.remove('active');
}

function switchGuideTab(os) {
    playSound('click');
    const btnAndroid = document.getElementById('guideTabAndroid');
    const btnIos = document.getElementById('guideTabIos');
    const contentAndroid = document.getElementById('guideContentAndroid');
    const contentIos = document.getElementById('guideContentIos');

    if (os === 'android') {
        if (btnAndroid) btnAndroid.classList.add('active');
        if (btnIos) btnIos.classList.remove('active');
        if (contentAndroid) contentAndroid.style.display = 'flex';
        if (contentIos) contentIos.style.display = 'none';
    } else {
        if (btnAndroid) btnAndroid.classList.remove('active');
        if (btnIos) btnIos.classList.add('active');
        if (contentAndroid) contentAndroid.style.display = 'none';
        if (contentIos) contentIos.style.display = 'flex';
    }
    initIcons();
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then((registration) => {
                    console.log('AntSound Service Worker ativo no escopo:', registration.scope);
                })
                .catch((err) => {
                    console.warn('Registro de Service Worker deferido:', err);
                });
        });
    }
}
