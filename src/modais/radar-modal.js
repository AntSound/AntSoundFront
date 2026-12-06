/**
 * Modal de busca e pareamento Bluetooth da faixa esportiva.
 */
let radarTimeout1 = null;
let radarTimeout2 = null;

function openRadarModal() {
    playSound('radar-ping');
    const modal = document.getElementById('radarModal');
    const statusMsg = document.getElementById('radarStatusMsg');
    const discCard = document.getElementById('discoveredCard');
    const progBox = document.getElementById('connectingProgress');

    modal.classList.add('active');
    statusMsg.textContent = 'Buscando Faixa AntSound via Bluetooth...';
    discCard.style.display = 'none';
    progBox.style.display = 'none';

    radarTimeout1 = setTimeout(() => {
        playSound('connected');
        statusMsg.textContent = 'Faixa AntSound Pro localizada!';
        discCard.style.display = 'flex';
        initIcons();
    }, 1300);
}

function closeRadarModal() {
    playSound('click');
    const modal = document.getElementById('radarModal');
    if (modal) modal.classList.remove('active');
    clearTimeout(radarTimeout1);
    clearTimeout(radarTimeout2);
}

function connectDiscoveredDevice() {
    playSound('click');
    const discCard = document.getElementById('discoveredCard');
    const progBox = document.getElementById('connectingProgress');
    const progBar = document.getElementById('connectProgressBar');
    const progText = document.getElementById('connectProgressText');
    const btnPair = document.getElementById('btnPairDevice');

    btnPair.style.pointerEvents = 'none';
    progBox.style.display = 'flex';
    discCard.style.opacity = '0.5';

    progBar.style.width = '30%';
    progText.textContent = 'Pareando Bluetooth LE 5.3...';

    radarTimeout2 = setTimeout(() => {
        progBar.style.width = '70%';
        progText.textContent = 'Sincronizando com microprocessador Cortex-S1...';

        setTimeout(() => {
            progBar.style.width = '100%';
            progText.textContent = 'Calibração acústica finalizada!';
            playSound('connected');

            setTimeout(() => {
                state.isConnected = true;
                closeRadarModal();
                updateDeviceConnectionUI();
                showToast('Faixa AntSound Pro Conectada! Bateria em 84%', 'bluetooth');
                btnPair.style.pointerEvents = 'all';
                discCard.style.opacity = '1';
            }, 600);
        }, 800);
    }, 800);
}
