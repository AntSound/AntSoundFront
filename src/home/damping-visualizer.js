/**
 * Controle do nível de abafamento e visualizador de espectro em tempo real.
 */
const filterDescriptions = [
    { max: 20, badge: 'TRANSPARÊNCIA', text: 'Transparência Total • Som ambiente natural sem atenuação' },
    { max: 45, badge: 'LEVE', text: 'Atenuação Sutil • Filtro leve de ruídos de fundo' },
    { max: 75, badge: 'EQUILÍBRIO', text: 'Equilíbrio perfeito entre foco e ambiente' },
    { max: 95, badge: 'AVANÇADO', text: 'Isolamento Acústico Avançado • IA suprimindo ruídos nocivos' },
    { max: 100, badge: 'SILÊNCIO', text: 'Isolamento Total Máximo • Silêncio acústico profundo' }
];

function updateDamping(value) {
    state.dampingLevel = parseInt(value, 10);
    const display = document.getElementById('filterPercentageDisplay');
    const desc = document.getElementById('filterDescription');
    const badge = document.getElementById('filterModeBadge');

    if (display) display.textContent = `${state.dampingLevel}%`;

    const matched = filterDescriptions.find(item => state.dampingLevel <= item.max) || filterDescriptions[2];
    if (desc) desc.textContent = matched.text;
    if (badge) badge.textContent = matched.badge;
}

let animationFrameId = null;

function startAudioVisualizer() {
    const canvas = document.getElementById('audioSpectrumCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    function render() {
        const width = canvas.width;
        const height = canvas.height;
        ctx.clearRect(0, 0, width, height);

        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 210, 255, 0.55)';
        ctx.lineWidth = 1.8;
        for (let x = 0; x < width; x++) {
            const freq1 = Math.sin((x * 0.05) + phase) * 14;
            const freq2 = Math.cos((x * 0.12) - phase * 1.5) * 6;
            const y = height / 2 + freq1 + freq2;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const dampingFactor = Math.max(0.04, 1 - (state.dampingLevel / 105));
        ctx.beginPath();
        ctx.strokeStyle = '#74dc12';
        ctx.lineWidth = 2.4;
        ctx.shadowColor = 'rgba(116, 220, 18, 0.7)';
        ctx.shadowBlur = 8;

        for (let x = 0; x < width; x++) {
            const rawFreq = Math.sin((x * 0.05) + phase) * 14;
            const y = height / 2 + (rawFreq * dampingFactor);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        phase += 0.07;
        animationFrameId = requestAnimationFrame(render);
    }

    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    render();
}
