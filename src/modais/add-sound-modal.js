/**
 * Modal de cadastro de novos sons personalizados para filtragem com IA.
 */
function openAddSoundModal() {
    playSound('click');
    const modal = document.getElementById('addSoundModal');
    const input = document.getElementById('customSoundName');
    const sensRange = document.getElementById('customSoundSensitivity');
    const sensText = document.getElementById('sensitivityValText');

    if (input) input.value = '';
    if (sensRange) sensRange.value = 85;
    if (sensText) sensText.textContent = '85%';
    state.currentAddAction = 'block';

    const btnBlock = document.getElementById('btnActionBlock');
    const btnPass = document.getElementById('btnActionPass');
    if (btnBlock && btnPass) {
        btnBlock.className = 'action-choice-btn active-block';
        btnPass.className = 'action-choice-btn';
    }

    if (modal) modal.classList.add('active');
    initIcons();
}

function closeAddSoundModal() {
    playSound('click');
    const modal = document.getElementById('addSoundModal');
    if (modal) modal.classList.remove('active');
}

function fillSoundSuggestion(name) {
    playSound('click');
    const input = document.getElementById('customSoundName');
    if (input) input.value = name;
}

function chooseSoundAction(action) {
    playSound('click');
    state.currentAddAction = action;
    const btnBlock = document.getElementById('btnActionBlock');
    const btnPass = document.getElementById('btnActionPass');

    if (action === 'block') {
        btnBlock.className = 'action-choice-btn active-block';
        btnPass.className = 'action-choice-btn';
    } else {
        btnBlock.className = 'action-choice-btn';
        btnPass.className = 'action-choice-btn active-pass';
    }
}

function handleSaveCustomSound(e) {
    e.preventDefault();
    const input = document.getElementById('customSoundName');
    const sensRange = document.getElementById('customSoundSensitivity');
    const name = input ? input.value.trim() : '';
    const sensitivity = sensRange ? sensRange.value : 85;

    if (!name) return;

    const newSound = {
        id: 'cust_' + Date.now(),
        name: name,
        action: state.currentAddAction,
        sensitivity: sensitivity,
        enabled: true
    };

    state.customSounds.push(newSound);
    renderCustomFilters();
    closeAddSoundModal();
    playSound('connected');

    const actionText = newSound.action === 'block' ? 'Bloqueando' : 'Permitindo Passar';
    showToast(`Novo som "${name}" configurado (${actionText}) na IA!`, 'sparkles');
}
