/**
 * Filtragem seletiva: interruptores padrão e lista de sons personalizados.
 */
function setFilter(key, enabled) {
    state.filters[key] = enabled;
    const toggleMap = {
        wind: 'toggleWind',
        voice: 'toggleVoice',
        sirens: 'toggleSirens',
        motors: 'toggleMotors',
        clicks: 'toggleClicks'
    };
    const input = document.getElementById(toggleMap[key]);
    if (input) input.checked = enabled;
}

function toggleFilterState(filterType, isChecked) {
    playSound('toggle');
    state.filters[filterType] = isChecked;

    const names = {
        wind: 'Redução de Vento',
        voice: 'Voz Humana',
        sirens: 'Sirenes de Trânsito',
        motors: 'Motores & Veículos',
        clicks: 'Cliques & Teclado'
    };

    const action = isChecked ? 'Ativado na IA' : 'Desativado na IA';
    showToast(`${names[filterType]}: ${action}`, isChecked ? 'check' : 'minus-circle');
}

function renderCustomFilters() {
    const container = document.getElementById('customFiltersContainer');
    if (!container) return;
    container.innerHTML = '';

    state.customSounds.forEach(sound => {
        const card = document.createElement('div');
        card.className = 'filter-item-card custom-filter-card';
        card.id = `filterItem_${sound.id}`;

        card.innerHTML = `
            <div class="filter-item-left">
                <div class="filter-type-icon">
                    <i data-lucide="sparkles"></i>
                </div>
                <div class="filter-type-info">
                    <div class="filter-title-row">
                        <h4>${sound.name}</h4>
                    </div>
                    <p>Som personalizado pela IA • Precisão ${sound.sensitivity}%</p>
                </div>
            </div>
            <div class="filter-item-actions" style="display:flex; align-items:center; gap:8px;">
                <button type="button" class="btn-delete-sound" onclick="deleteCustomSound('${sound.id}')" title="Excluir este som da IA">
                    <i data-lucide="trash-2"></i>
                </button>
                <label class="toggle-switch">
                    <input type="checkbox" ${sound.enabled ? 'checked' : ''} onchange="toggleCustomFilter('${sound.id}', this.checked)">
                    <span class="toggle-slider"></span>
                </label>
            </div>
        `;

        container.appendChild(card);
    });

    initIcons();
}

function toggleCustomFilter(id, isChecked) {
    playSound('toggle');
    const sound = state.customSounds.find(s => s.id === id);
    if (!sound) return;
    sound.enabled = isChecked;
    showToast(`"${sound.name}": ${isChecked ? 'Filtro Ativado' : 'Filtro Desativado'}`, isChecked ? 'check' : 'minus-circle');
}

function deleteCustomSound(id) {
    playSound('disconnect');
    const soundIndex = state.customSounds.findIndex(s => s.id === id);
    if (soundIndex === -1) return;
    const soundName = state.customSounds[soundIndex].name;
    state.customSounds.splice(soundIndex, 1);
    renderCustomFilters();
    showToast(`Som "${soundName}" removido da IA.`, 'trash-2');
}
