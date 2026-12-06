/**
 * Módulo de autenticação: logo animada, alternância login/cadastro e sessão.
 */
function initLogoWaveform() {
    const container = document.getElementById('authWaveform');
    if (!container) return;
    container.innerHTML = '';

    const barsConfig = [
        { h: 10, color: 'green', dur: 0.72, delay: 0,    min: 0.15 },
        { h: 18, color: 'green', dur: 0.65, delay: 0.08, min: 0.2  },
        { h: 28, color: 'green', dur: 0.55, delay: 0.05, min: 0.18 },
        { h: 40, color: 'green', dur: 0.80, delay: 0.12, min: 0.22 },
        { h: 55, color: 'green', dur: 0.60, delay: 0.04, min: 0.25 },
        { h: 68, color: 'green', dur: 0.70, delay: 0.10, min: 0.2  },
        { h: 75, color: 'green', dur: 0.50, delay: 0.02, min: 0.3  },
        { h: 80, color: 'green', dur: 0.45, delay: 0,    min: 0.35 },
        { h: 80, color: 'green', dur: 0.90, delay: 0.15, min: 0.3  },
        { type: 's' },
        { h: 80, color: 'white', dur: 0.55, delay: 0,    min: 0.35 },
        { h: 75, color: 'white', dur: 0.75, delay: 0.06, min: 0.3  },
        { h: 64, color: 'white', dur: 0.60, delay: 0.10, min: 0.25 },
        { h: 50, color: 'white', dur: 0.85, delay: 0.08, min: 0.22 },
        { h: 36, color: 'white', dur: 0.65, delay: 0.04, min: 0.2  },
        { h: 22, color: 'white', dur: 0.70, delay: 0.12, min: 0.18 },
        { h: 14, color: 'white', dur: 0.58, delay: 0.05, min: 0.15 },
        { h: 8,  color: 'white', dur: 0.80, delay: 0.09, min: 0.12 },
    ];

    barsConfig.forEach(b => {
        if (b.type === 's') {
            const sSpan = document.createElement('span');
            sSpan.className = 's-letter';
            sSpan.textContent = 'S';
            container.appendChild(sSpan);
        } else if (b.type === 'divider') {
            const d = document.createElement('div');
            d.className = 'wv-divider';
            d.style.setProperty('--dur', '1.1s');
            d.style.animationDelay = '0.3s';
            container.appendChild(d);
        } else {
            const bar = document.createElement('div');
            bar.className = `bar ${b.color}`;
            bar.style.height = b.h + 'px';
            bar.style.setProperty('--dur', b.dur + 's');
            bar.style.setProperty('--min-scale', b.min);
            bar.style.animationDelay = b.delay + 's';
            container.appendChild(bar);
        }
    });
}

function switchAuthTab(tab) {
    playSound('click');
    const formLogin = document.getElementById('loginForm');
    const formCadastro = document.getElementById('cadastroForm');
    const heading = document.getElementById('authHeading');
    const subtitle = document.getElementById('authSubtitle');
    const switchText = document.getElementById('authSwitchText');

    if (tab === 'login') {
        if (formLogin) formLogin.classList.add('active');
        if (formCadastro) formCadastro.classList.remove('active');
        if (heading) heading.textContent = 'Bem-vindo ao AntSound';
        if (subtitle) subtitle.textContent = 'Sua performance, seu som, sua faixa.';
        if (switchText) {
            switchText.innerHTML = 'Ainda sem conta? <a href="#" onclick="toggleAuthMode(event, \'cadastro\')">Faça seu cadastro</a>';
        }
    } else {
        if (formLogin) formLogin.classList.remove('active');
        if (formCadastro) formCadastro.classList.add('active');
        if (heading) heading.textContent = 'Criar Conta';
        if (subtitle) subtitle.textContent = 'Sua performance, seu som, sua faixa.';
        if (switchText) {
            switchText.innerHTML = 'Já tem uma conta? <a href="#" onclick="toggleAuthMode(event, \'login\')">Entrar</a>';
        }
    }
}

function toggleAuthMode(e, mode) {
    if (e) e.preventDefault();
    switchAuthTab(mode);
}

function togglePassVisibility(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function handleForgotPassword(e) {
    e.preventDefault();
    showToast('Link de recuperação enviado para seu e-mail!', 'mail');
}

function handleLoginSubmit(e) {
    e.preventDefault();
    playSound('click');
    const btn = document.getElementById('loginSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'CONECTANDO...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        state.isAuthenticated = true;
        state.isConnected = false;

        document.getElementById('authScreen').classList.remove('active');
        document.getElementById('appMainContent').style.display = 'flex';

        updateDeviceConnectionUI();
        showToast('Login realizado! Microprocessador aguardando conexão.', 'bluetooth-off');
        btn.disabled = false;
        btn.textContent = 'ENTRAR';
        btn.style.opacity = '1';
        initIcons();
        startAudioVisualizer();
        initStatusSpectrum();
    }, 800);
}

function handleCadastroSubmit(e) {
    e.preventDefault();
    playSound('click');
    const nameInput = document.getElementById('cadName').value || 'João Silva';
    const initials = nameInput.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

    document.getElementById('headerUserName').textContent = nameInput;
    document.getElementById('profileNameDisplay').textContent = nameInput;
    document.getElementById('headerInitials').textContent = initials;

    const btn = document.getElementById('cadSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'CRIANDO CONTA...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        state.isAuthenticated = true;
        state.isConnected = false;

        document.getElementById('authScreen').classList.remove('active');
        document.getElementById('appMainContent').style.display = 'flex';

        updateDeviceConnectionUI();
        showToast(`Bem-vindo, ${nameInput}! Conecte seu dispositivo AntSound.`, 'sparkles');
        btn.disabled = false;
        btn.textContent = 'CRIAR CONTA';
        btn.style.opacity = '1';
        switchAuthTab('login');
        initIcons();
        startAudioVisualizer();
        initStatusSpectrum();
    }, 850);
}

function logoutToAuthScreen() {
    playSound('disconnect');
    state.isAuthenticated = false;
    state.isConnected = false;

    document.getElementById('appMainContent').style.display = 'none';
    document.getElementById('authScreen').classList.add('active');
    showToast('Você saiu da sua conta.', 'log-out');
}
