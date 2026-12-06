/**
 * Barra superior de apresentação (Áudio UI, Modo Celular, Tela cheia e Reiniciar).
 */
function enterImmersiveFullscreen() {
    document.body.classList.add('immersive-fullscreen');
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
    }
    showToast('Tela cheia ativada (pressione ESC para sair)', 'maximize');
}

function exitImmersiveFullscreen() {
    if (!document.body.classList.contains('immersive-fullscreen')) return;
    document.body.classList.remove('immersive-fullscreen');
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }
}

function setupToolbar() {
    const btnAudio = document.getElementById('toggleAudioEffectsBtn');
    const btnView = document.getElementById('toggleViewModeBtn');
    const btnFullscreen = document.getElementById('fullscreenPresentationBtn');
    const btnReset = document.getElementById('quickResetBtn');
    const viewText = document.getElementById('viewModeText');
    const viewport = document.getElementById('appViewport');

    if (btnAudio) {
        btnAudio.addEventListener('click', () => {
            state.audioEffectsEnabled = !state.audioEffectsEnabled;
            btnAudio.querySelector('span').textContent = state.audioEffectsEnabled ? 'Áudio UI: Ativo' : 'Áudio UI: Mudo';
            showToast(state.audioEffectsEnabled ? 'Efeitos sonoros ativados' : 'Efeitos sonoros desativados', 'volume-2');
            if (state.audioEffectsEnabled) playSound('click');
        });
    }

    if (btnView) {
        btnView.addEventListener('click', () => {
            playSound('click');
            if (viewport.classList.contains('frame-mode')) {
                viewport.classList.remove('frame-mode');
                viewport.classList.add('full-mode');
                viewText.textContent = 'Sem Borda';
            } else {
                viewport.classList.remove('full-mode');
                viewport.classList.add('frame-mode');
                viewText.textContent = 'Modo Celular';
            }
        });
    }

    if (btnFullscreen) {
        btnFullscreen.addEventListener('click', () => {
            playSound('click');
            enterImmersiveFullscreen();
        });
    }

    if (btnReset) {
        btnReset.addEventListener('click', () => {
            playSound('disconnect');
            logoutToAuthScreen();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.body.classList.contains('immersive-fullscreen')) {
            exitImmersiveFullscreen();
        }
    });

    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement && document.body.classList.contains('immersive-fullscreen')) {
            document.body.classList.remove('immersive-fullscreen');
        }
    });
}
