class AudioEffects {
    constructor() {
        this.isMuted = localStorage.getItem('isMuted') === 'true';
        this.initSounds();
        this.initCursor();
        this.initEventListeners();
        this.updateSoundIcon();
    }

    initSounds() {
        // Defining local sound files. 
        // Ensure you add these files to a folder named 'sounds' in your project root.
        this.sounds = {
            hover: new Audio('sounds/hover.mp3'),
            click: new Audio('sounds/click.mp3'),
            card: new Audio('sounds/card.mp3'),
            trail: new Audio('sounds/trail.mp3')
        };

        // Pre-configure volumes
        if (this.sounds.hover) this.sounds.hover.volume = 0.2;
        if (this.sounds.click) this.sounds.click.volume = 0.3;
        if (this.sounds.card) this.sounds.card.volume = 0.15;
        if (this.sounds.trail) this.sounds.trail.volume = 0.20;
    }

    initCursor() {
        this.cursor = document.getElementById('neon-cursor');
        this.trail = document.getElementById('cursor-trail');
        
        if (!this.cursor) return;

        window.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            
            this.cursor.style.left = `${x}px`;
            this.cursor.style.top = `${y}px`;
            
            requestAnimationFrame(() => {
                if (this.trail) {
                    this.trail.style.left = `${x}px`;
                    this.trail.style.top = `${y}px`;
                    this.trail.style.transition = 'all 0.15s ease-out';
                }
            });
        });
    }

    initEventListeners() {
        // Toggle Sound
        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
            soundToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMute();
            });
        }

        // Interaction Identification
        document.addEventListener('mouseover', (e) => {
            const target = e.target.closest('button, a, .contact-card, .community-card, .skill-box, .project-card, .language-item, .nav-link, .theme-toggle-nav, .tech-badge, .timeline-item-flat, .tag');
            if (target) {
                this.cursor.classList.add('hovering');
                if (this.trail) this.trail.classList.add('hovering');
                
                if (target.classList.contains('community-card') || target.classList.contains('project-card') || target.classList.contains('skill-box')) {
                    this.playSound('card');
                } else {
                    this.playSound('hover');
                }
            }
        });

        document.addEventListener('mouseout', (e) => {
            const target = e.target.closest('button, a, .contact-card, .community-card, .skill-box, .project-card, .language-item, .tech-badge, .timeline-item-flat, .tag');
            if (target) {
                this.cursor.classList.remove('hovering');
                if (this.trail) this.trail.classList.remove('hovering');
            }
        });

        document.addEventListener('click', (e) => {
            const target = e.target.closest('button, a, .contact-card');
            if (target) {
                this.playSound('click');
            }
        });
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        localStorage.setItem('isMuted', this.isMuted);
        this.updateSoundIcon();
    }

    updateSoundIcon() {
        const soundToggle = document.getElementById('sound-toggle');
        if (!soundToggle) return;
        
        const icon = soundToggle.querySelector('i');
        if (this.isMuted) {
            icon.className = 'fas fa-volume-mute';
            soundToggle.classList.add('muted');
        } else {
            icon.className = 'fas fa-volume-up';
            soundToggle.classList.remove('muted');
        }
    }

    playSound(soundName) {
        if (this.isMuted) return;
        const sound = this.sounds[soundName];
        if (sound) {
            // Reset and play for overlapping sounds
            sound.currentTime = 0;
            sound.play().catch(err => {
                // Ignore errors if files don't exist yet
                console.warn(`Audio play failed for ${soundName}:`, err.message);
            });
        }
    }
}

// Initializing the effects
document.addEventListener('DOMContentLoaded', () => {
    window.audioEffects = new AudioEffects();
});
