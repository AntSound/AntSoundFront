/**
 * Estado de conexão da faixa esportiva (conectada/desconectada).
 */
function updateDeviceConnectionUI() {
    const cardDisc = document.getElementById('cardDisconnected');
    const cardConn = document.getElementById('cardConnected');
    const batteryText = document.getElementById('batteryPercentText');
    const topBatteryBar = document.getElementById('topBatteryBar');

    if (state.isConnected) {
        if (cardDisc) cardDisc.style.display = 'none';
        if (cardConn) cardConn.style.display = 'block';
        if (batteryText) batteryText.textContent = `${state.batteryPercent}%`;
        if (topBatteryBar) topBatteryBar.style.width = `${state.batteryPercent}%`;
    } else {
        if (cardDisc) cardDisc.style.display = 'block';
        if (cardConn) cardConn.style.display = 'none';
        if (topBatteryBar) topBatteryBar.style.width = '20%';
    }
}

function disconnectDevice() {
    playSound('disconnect');
    state.isConnected = false;
    updateDeviceConnectionUI();
    showToast('Faixa desconectada.', 'bluetooth-off');
}
