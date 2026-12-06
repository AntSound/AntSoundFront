/**
 * Perfis pré-definidos de uso (Esporte, Escolar, Ambiente).
 */
function selectPresetMode(mode) {
    playSound('click');
    state.activeMode = mode;

    document.querySelectorAll('.mode-card').forEach(card => card.classList.remove('active'));
    const slider = document.getElementById('dampingSlider');

    if (mode === 'sport') {
        document.getElementById('modeSport').classList.add('active');
        if (slider) slider.value = 40;
        updateDamping(40);
        setFilter('wind', true);
        setFilter('sirens', true);
        setFilter('motors', true);
        setFilter('clicks', false);
        showToast('Modo Esporte: Redução de vento ativa & Trânsito seguro', 'activity');
    } else if (mode === 'school') {
        document.getElementById('modeSchool').classList.add('active');
        if (slider) slider.value = 85;
        updateDamping(85);
        setFilter('voice', true);
        setFilter('wind', false);
        setFilter('clicks', true);
        setFilter('motors', true);
        showToast('Modo Escolar: Foco elevado & Atenuação de murmúrios', 'graduation-cap');
    } else if (mode === 'ambient') {
        document.getElementById('modeAmbient').classList.add('active');
        if (slider) slider.value = 65;
        updateDamping(65);
        setFilter('wind', true);
        setFilter('voice', true);
        setFilter('sirens', true);
        setFilter('motors', true);
        setFilter('clicks', false);
        showToast('Modo Ambiente: Adaptação inteligente ao decibel local', 'trees');
    }
}
