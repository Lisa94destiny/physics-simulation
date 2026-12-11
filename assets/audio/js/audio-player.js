// Atelier Physics 导览音频播放器组件（支持中英文双语本地音频与优雅报错兜底）
class AudioPlayer {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.playerElement = null;
        this.progressBar = null;
        this.volumeControl = null;
        this.speedBtn = null;
        this.currentLang = localStorage.getItem('physics_lab_lang') || 'zh';
        this.audioBasePath = this.resolveAudioBasePath();
    }

    resolveAudioBasePath() {
        const path = window.location.pathname;
        if (path.includes('/categories/')) return '../assets/audio/';
        if (path.includes('/simulations/')) {
            const parts = path.split('/simulations/')[1].split('/');
            return '../'.repeat(parts.length) + 'assets/audio/';
        }
        return 'assets/audio/';
    }

    getTrackUrl(lang) {
        const file = lang === 'en' ? 'introduction-en.mp3' : 'introduction.mp3';
        return this.audioBasePath + file;
    }

    init() {
        this.audio = new Audio();
        this.audio.preload = 'metadata';

        this.createPlayerElement();
        this.bindEvents();
        this.loadAudio(this.currentLang);
    }

    loadAudio(lang) {
        this.currentLang = lang || (localStorage.getItem('physics_lab_lang') || 'zh');
        const targetUrl = this.getTrackUrl(this.currentLang);
        const fallbackUrl = this.getTrackUrl('zh');

        this.audio.src = targetUrl;
        this.audio.onerror = () => {
            if (this.audio.src && !this.audio.src.endsWith('introduction.mp3')) {
                this.audio.src = fallbackUrl;
                this.audio.load();
            } else {
                this.setStatusText(
                    this.currentLang === 'en' ? 'Audio unavailable' : '音频加载失败'
                );
            }
        };
        this.audio.load();
        this.updateTrackLabel();
    }

    updateTrackLabel() {
        if (!this.trackLabel) return;
        const lang = localStorage.getItem('physics_lab_lang') || this.currentLang || 'zh';
        this.trackLabel.textContent = lang === 'en'
            ? 'Audio Guide · Atelier Physics'
            : '上手导引 · 物理可视化艺廊';
    }

    setStatusText(text) {
        if (this.trackLabel) {
            this.trackLabel.textContent = text;
        }
    }

    createPlayerElement() {
        this.playerElement = document.createElement('div');
        this.playerElement.id = 'atelier-audio-player';
        this.playerElement.className = 'fixed bottom-0 left-0 right-0 bg-indigo-100 shadow-lg transform translate-y-full transition-transform duration-300 z-50';
        this.playerElement.style.minHeight = '68px';
        this.playerElement.style.transform = 'translateY(100%)';

        this.playerElement.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3">
                <div class="flex flex-wrap items-center justify-between gap-3 sm:gap-5">
                    <!-- 左侧：播放/重播按钮 + 时间 -->
                    <div class="flex items-center gap-3">
                        <button id="play-pause-btn" type="button" aria-label="Play or Pause"
                            class="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center focus:outline-none shadow-md transition-transform hover:scale-105">
                            <i class="fas fa-play text-xs ml-0.5" id="play-icon"></i>
                            <i class="fas fa-pause hidden text-xs" id="pause-icon"></i>
                        </button>
                        <button id="restart-btn" type="button" aria-label="Restart"
                            class="w-8 h-8 rounded-full bg-indigo-200 text-indigo-600 flex items-center justify-center focus:outline-none transition-colors">
                            <i class="fas fa-redo-alt text-xs"></i>
                        </button>
                        <div class="flex flex-col ml-1">
                            <span id="audio-track-label" class="text-xs font-semibold text-[#171513] leading-tight">上手导引 · 物理可视化艺廊</span>
                            <div class="flex items-center space-x-1 font-mono text-[11px] text-[#5B554E] mt-0.5">
                                <span id="current-time">0:00</span>
                                <span>/</span>
                                <span id="duration">0:00</span>
                            </div>
                        </div>
                    </div>

                    <!-- 中间：进度条 -->
                    <div class="flex-1 min-w-[140px] mx-2">
                        <div id="audio-progress-track" class="h-2.5 bg-[#171513]/10 rounded-full overflow-hidden cursor-pointer">
                            <div id="progress-bar" class="h-full bg-indigo-500 w-0 rounded-full transition-[width] duration-100"></div>
                        </div>
                    </div>

                    <!-- 右侧：音量、倍速与关闭 -->
                    <div class="flex items-center gap-3">
                        <div class="hidden sm:flex items-center gap-1.5">
                            <button id="volume-btn" type="button" aria-label="Mute" class="w-7 h-7 flex items-center justify-center text-[#5B554E] hover:text-[#171513]">
                                <i class="fas fa-volume-up text-xs"></i>
                            </button>
                            <input type="range" id="volume-control" min="0" max="1" step="0.05" value="1"
                                class="w-16 h-1.5 bg-[#171513]/15 rounded-lg appearance-none cursor-pointer accent-[#C86D2D]">
                        </div>
                        <div class="relative">
                            <button id="speed-btn" type="button" class="px-2.5 h-8 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center focus:outline-none">
                                <span class="text-xs font-mono font-semibold">1x</span>
                            </button>
                            <div id="speed-dropdown" class="absolute bottom-full right-0 mb-2 bg-[#FAF7F2] border border-[#171513]/15 rounded-xl shadow-xl hidden overflow-hidden min-w-[74px]">
                                <div class="text-xs py-1">
                                    <button type="button" class="speed-option w-full px-3 py-1.5 text-left hover:bg-[#C86D2D]/10" data-speed="0.5">0.5x</button>
                                    <button type="button" class="speed-option w-full px-3 py-1.5 text-left hover:bg-[#C86D2D]/10" data-speed="0.75">0.75x</button>
                                    <button type="button" class="speed-option w-full px-3 py-1.5 text-left hover:bg-[#C86D2D]/10 bg-[#171513] text-white" data-speed="1">1x</button>
                                    <button type="button" class="speed-option w-full px-3 py-1.5 text-left hover:bg-[#C86D2D]/10" data-speed="1.25">1.25x</button>
                                    <button type="button" class="speed-option w-full px-3 py-1.5 text-left hover:bg-[#C86D2D]/10" data-speed="1.5">1.5x</button>
                                    <button type="button" class="speed-option w-full px-3 py-1.5 text-left hover:bg-[#C86D2D]/10" data-speed="2">2x</button>
                                </div>
                            </div>
                        </div>
                        <button id="close-player-btn" type="button" aria-label="Close" class="w-8 h-8 rounded-full flex items-center justify-center text-[#5B554E] hover:text-[#171513] hover:bg-[#171513]/5 transition-colors">
                            <i class="fas fa-times text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(this.playerElement);

        this.playPauseBtn = document.getElementById('play-pause-btn');
        this.playIcon = document.getElementById('play-icon');
        this.pauseIcon = document.getElementById('pause-icon');
        this.restartBtn = document.getElementById('restart-btn');
        this.progressBar = document.getElementById('progress-bar');
        this.progressTrack = document.getElementById('audio-progress-track');
        this.currentTimeDisplay = document.getElementById('current-time');
        this.durationDisplay = document.getElementById('duration');
        this.volumeControl = document.getElementById('volume-control');
        this.volumeBtn = document.getElementById('volume-btn');
        this.speedBtn = document.getElementById('speed-btn');
        this.speedDropdown = document.getElementById('speed-dropdown');
        this.closePlayerBtn = document.getElementById('close-player-btn');
        this.trackLabel = document.getElementById('audio-track-label');
    }

    bindEvents() {
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.restartBtn.addEventListener('click', () => this.restart());

        if (this.volumeControl) {
            this.volumeControl.addEventListener('input', () => {
                this.setVolume(this.volumeControl.value);
            });
        }

        if (this.volumeBtn) {
            this.volumeBtn.addEventListener('click', () => {
                const muted = this.audio.volume > 0;
                this.setVolume(muted ? 0 : 1);
                if (this.volumeControl) this.volumeControl.value = muted ? 0 : 1;
                this.volumeBtn.innerHTML = muted
                    ? '<i class="fas fa-volume-mute text-xs"></i>'
                    : '<i class="fas fa-volume-up text-xs"></i>';
            });
        }

        this.speedBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.speedDropdown.classList.toggle('hidden');
        });

        const speedOptions = this.playerElement.querySelectorAll('.speed-option');
        speedOptions.forEach(option => {
            option.addEventListener('click', () => {
                const speed = option.getAttribute('data-speed');
                this.setPlaybackRate(parseFloat(speed));
                this.speedBtn.querySelector('span').textContent = `${speed}x`;
                this.speedDropdown.classList.add('hidden');

                speedOptions.forEach(opt => {
                    const active = opt.getAttribute('data-speed') === speed;
                    opt.classList.toggle('bg-[#171513]', active);
                    opt.classList.toggle('text-white', active);
                });
            });
        });

        this.closePlayerBtn.addEventListener('click', () => this.hidePlayer());

        document.addEventListener('click', (e) => {
            if (!this.speedBtn.contains(e.target) && !this.speedDropdown.contains(e.target)) {
                this.speedDropdown.classList.add('hidden');
            }
        });

        this.audio.addEventListener('timeupdate', () => this.updateProgress());

        this.audio.addEventListener('ended', () => {
            this.playIcon.classList.remove('hidden');
            this.pauseIcon.classList.add('hidden');
            this.isPlaying = false;
        });

        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());

        this.progressTrack.addEventListener('click', (e) => {
            if (!this.audio.duration || isNaN(this.audio.duration)) return;
            const rect = this.progressTrack.getBoundingClientRect();
            const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            this.audio.currentTime = pos * this.audio.duration;
        });

        // 当用户切换页面语言时同步切换导览音频语言
        const syncLangHandler = () => {
            setTimeout(() => {
                const nextLang = localStorage.getItem('physics_lab_lang') || 'zh';
                if (nextLang !== this.currentLang) {
                    const wasPlaying = this.isPlaying;
                    this.pause();
                    this.progressBar.style.width = '0%';
                    this.currentTimeDisplay.textContent = '0:00';
                    this.durationDisplay.textContent = '0:00';
                    this.loadAudio(nextLang);
                    if (wasPlaying) this.play();
                } else {
                    this.updateTrackLabel();
                }
            }, 40);
        };
        const langBtn = document.getElementById('lang-toggle-btn');
        const langMobileBtn = document.getElementById('lang-toggle-mobile');
        if (langBtn) langBtn.addEventListener('click', syncLangHandler);
        if (langMobileBtn) langMobileBtn.addEventListener('click', syncLangHandler);
    }

    showPlayer() {
        this.playerElement.classList.remove('translate-y-full');
        this.playerElement.style.transform = 'translateY(0)';
        this.updateTrackLabel();
    }

    hidePlayer() {
        this.playerElement.classList.add('translate-y-full');
        this.playerElement.style.transform = 'translateY(100%)';
        this.pause();
    }

    play() {
        const playPromise = this.audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.playIcon.classList.add('hidden');
                this.pauseIcon.classList.remove('hidden');
                this.isPlaying = true;
                this.updateTrackLabel();
            }).catch(error => {
                console.error('音频播放受限或加载异常:', error);
                this.playIcon.classList.remove('hidden');
                this.pauseIcon.classList.add('hidden');
                this.isPlaying = false;
            });
        }
    }

    pause() {
        this.audio.pause();
        this.playIcon.classList.remove('hidden');
        this.pauseIcon.classList.add('hidden');
        this.isPlaying = false;
    }

    togglePlayPause() {
        if (this.isPlaying) this.pause();
        else this.play();
    }

    restart() {
        this.audio.currentTime = 0;
        this.play();
    }

    setVolume(value) {
        this.audio.volume = value;
    }

    setPlaybackRate(value) {
        this.audio.playbackRate = value;
    }

    updateProgress() {
        if (!this.audio.duration || isNaN(this.audio.duration)) return;
        const progress = (this.audio.currentTime / this.audio.duration) * 100;
        this.progressBar.style.width = `${progress}%`;
        this.currentTimeDisplay.textContent = this.formatTime(this.audio.currentTime);
    }

    updateDuration() {
        if (!this.audio.duration || isNaN(this.audio.duration)) return;
        this.durationDisplay.textContent = this.formatTime(this.audio.duration);
    }

    formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

// 在页面加载完成后挂载音频按钮与播放器
document.addEventListener('DOMContentLoaded', () => {
    const audioButton = document.createElement('a');
    audioButton.id = 'audio-guide-btn';
    audioButton.href = '#';
    audioButton.className = 'magnetic-btn btn-glass';

    const lang = localStorage.getItem('physics_lab_lang') || 'zh';
    audioButton.innerHTML = `<i class="fas fa-headphones mr-2"></i>${lang === 'en' ? 'Audio Guide' : '上手导引'}`;

    const exploreButton = document.querySelector('a[href="#simulations"]');
    if (exploreButton && exploreButton.parentNode) {
        exploreButton.parentNode.appendChild(audioButton);
    }

    const audioPlayer = new AudioPlayer();
    audioPlayer.init();

    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        const mobileMenuContent = mobileMenu.querySelector('.px-2.pt-2.pb-3.space-y-1');
        if (mobileMenuContent) {
            const mobileAudioButton = document.createElement('a');
            mobileAudioButton.href = '#';
            mobileAudioButton.className = 'block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#171513] hover:bg-[#171513]/5';
            mobileAudioButton.innerHTML = `<i class="fas fa-headphones mr-2 text-[#C86D2D]"></i>${lang === 'en' ? 'Audio Guide' : '上手导引'}`;
            mobileMenuContent.appendChild(mobileAudioButton);

            mobileAudioButton.addEventListener('click', (e) => {
                e.preventDefault();
                mobileMenu.classList.add('hidden');
                audioPlayer.showPlayer();
                audioPlayer.play();
            });
        }
    }

    audioButton.addEventListener('click', (e) => {
        e.preventDefault();
        audioPlayer.showPlayer();
        audioPlayer.play();
    });
});
