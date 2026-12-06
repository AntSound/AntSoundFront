/**
 * Orquestrador do frontend modular AntSound.
 * Carrega os fragmentos HTML de cada tela/modal e inicializa a aplicação.
 */
const COMPONENT_MOUNTS = [
    { targetId: 'mountAuth', path: 'src/auth/auth.html' },
    { targetId: 'mountHome', path: 'src/home/home.html' },
    { targetId: 'mountStatus', path: 'src/status/status.html' },
    { targetId: 'mountAjustes', path: 'src/ajustes/ajustes.html' },
    { targetId: 'mountPerfil', path: 'src/perfil/perfil.html' },
    { targetId: 'mountRadarModal', path: 'src/modais/radar-modal.html' },
    { targetId: 'mountAddSoundModal', path: 'src/modais/add-sound-modal.html' },
    { targetId: 'mountInstallGuideModal', path: 'src/modais/install-guide-modal.html' }
];

async function mountComponent(targetId, path) {
    const slot = document.getElementById(targetId);
    if (!slot) return;

    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) {
        throw new Error(`Falha ao carregar componente ${path}: HTTP ${response.status}`);
    }
    slot.outerHTML = await response.text();
}

async function bootstrapFrontend() {
    try {
        await Promise.all(COMPONENT_MOUNTS.map(c => mountComponent(c.targetId, c.path)));
    } catch (err) {
        console.error('[AntSound] Erro ao montar módulos HTML:', err);
    }

    initIcons();
    initLogoWaveform();
    setupToolbar();
    updateClock();
    registerServiceWorker();

    setInterval(updateClock, 30000);
}

document.addEventListener('DOMContentLoaded', bootstrapFrontend);
