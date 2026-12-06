/**
 * Estado global da aplicação AntSound.
 */
const state = {
    isAuthenticated: false,
    isConnected: false,
    batteryPercent: 84,
    dampingLevel: 65,
    activeMode: 'sport',
    audioEffectsEnabled: true,
    viewMode: 'frame', // 'frame' | 'full'
    currentTab: 'tabHome',
    filters: {
        wind: true,
        voice: true,
        sirens: true,
        motors: true,
        clicks: false
    },
    filterModes: {
        wind: 'block',
        voice: 'pass',
        sirens: 'safety',
        motors: 'block',
        clicks: 'block'
    },
    customSounds: [],
    currentAddAction: 'block'
};
