// GERENCIADOR CENTRAL DE ÁUDIO DO CODE RACER
// Quando você tiver seus arquivos de som, coloque-os na pasta "assets/audio/"
// e preencha os caminhos abaixo.

const SoundManager = {
    settings: JSON.parse(localStorage.getItem('codeRacerAudio')) || {
        sfx: true,
        bgm: true
    },

    // Mapeamento dos arquivos de áudio (deixe vazio '' até adicionar os seus)
    files: {
        click: '',      // ex: 'assets/audio/click.mp3'
        correct: '',    // ex: 'assets/audio/acerto.mp3'
        wrong: '',      // ex: 'assets/audio/erro.mp3'
        victory: '',    // ex: 'assets/audio/vitoria.mp3'
        gameover: '',   // ex: 'assets/audio/derrota.mp3'
        upgrade: '',    // ex: 'assets/audio/upgrade.mp3'
        bgmMenu: '',    // ex: 'assets/audio/musica-menu.mp3'
        bgmRace: ''     // ex: 'assets/audio/musica-corrida.mp3'
    },

    currentMusic: null,

    saveSettings() {
        localStorage.setItem('codeRacerAudio', JSON.stringify(this.settings));
    },

    setSfxEnabled(enabled) {
        this.settings.sfx = enabled;
        this.saveSettings();
    },

    setBgmEnabled(enabled) {
        this.settings.bgm = enabled;
        this.saveSettings();
        if (!enabled && this.currentMusic) {
            this.currentMusic.pause();
        } else if (enabled && this.currentMusic) {
            this.currentMusic.play().catch(() => {});
        }
    },

    // Toca um efeito sonoro curto (SFX)
    playSfx(soundKey) {
        if (!this.settings.sfx) return;
        const src = this.files[soundKey];
        if (!src) return; // Ignora silenciosamente se o arquivo ainda não foi adicionado

        const audio = new Audio(src);
        audio.volume = 0.7;
        audio.play().catch(() => {});
    },

    // Toca música de fundo em loop (BGM)
    playMusic(musicKey) {
        const src = this.files[musicKey];
        if (!src) return;

        if (this.currentMusic) {
            this.currentMusic.pause();
        }

        this.currentMusic = new Audio(src);
        this.currentMusic.loop = true;
        this.currentMusic.volume = 0.35;

        if (this.settings.bgm) {
            this.currentMusic.play().catch(() => {});
        }
    }
};