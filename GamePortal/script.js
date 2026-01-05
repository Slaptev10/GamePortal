// script.js
class GamePortal {
    constructor() {
        this.currentLevel = 1;
        this.totalLevels = 10;
        this.levels = [
            { name: 'Новичок', icon: '🌱' },
            { name: 'Легко', icon: '🟢' },
            { name: 'Средне', icon: '🟡' },
            { name: 'Сложно', icon: '🟠' },
            { name: 'Мастер', icon: '🔴' },
            { name: 'Эксперт', icon: '🟣' },
            { name: 'Легенда', icon: '⚡' },
            { name: 'Миф', icon: '⭐' },
            { name: 'Бог', icon: '👑' },
            { name: 'Император', icon: '🏆' }
        ];
        this.init();
    }

    init() {
        this.renderLevels();
        this.updateProgress();
        this.loadProgress();
        this.bindEvents();
    }

    renderLevels() {
        const grid = document.getElementById('levelsGrid');
        grid.innerHTML = '';

        this.levels.slice(0, this.totalLevels).forEach((level, index) => {
            const levelNum = index + 1;
            const isUnlocked = levelNum <= this.currentLevel;
            const isCurrent = levelNum === this.currentLevel;

            const levelCard = document.createElement('div');
            levelCard.className = `level-card ${isUnlocked ? '' : 'locked'} ${isCurrent ? 'current' : ''}`;
            levelCard.dataset.level = levelNum;

            levelCard.innerHTML = `
                <div class="level-glow"></div>
                <div class="level-number">${levelNum}</div>
                <div class="level-icon">${level.icon}</div>
                <div class="level-name">${level.name}</div>
            `;

            if (isUnlocked) {
                levelCard.addEventListener('click', () => this.selectLevel(levelNum));
            }

            grid.appendChild(levelCard);
        });
    }

    updateProgress() {
        const progress = (this.currentLevel / this.totalLevels) * 100;
        const progressFill = document.getElementById('progressFill');
        const currentLevelEl = document.getElementById('currentLevel');

        currentLevelEl.textContent = this.currentLevel;
        progressFill.style.width = `${progress}%`;

        // Анимация "проблеска" при обновлении
        progressFill.style.transform = 'scaleX(1.05)';
        setTimeout(() => {
            progressFill.style.transform = 'scaleX(1)';
        }, 200);
    }

    selectLevel(levelNum) {
        if (levelNum > this.currentLevel) return;

        // Анимация выбора уровня
        const card = document.querySelector(`[data-level="${levelNum}"]`);
        card.style.transform = 'scale(1.1) rotate(5deg)';
        
        setTimeout(() => {
            card.style.transform = '';
            alert(`🎮 Загружается уровень ${levelNum}: ${this.levels[levelNum-1].name}!\n\nСкоро здесь будет игра!`);
        }, 300);
    }

    unlockNextLevel() {
        if (this.currentLevel < this.totalLevels) {
            this.currentLevel++;
            this.saveProgress();
            this.renderLevels();
            this.updateProgress();

            // Праздничная анимация разблокировки
            const newCard = document.querySelector(`[data-level="${this.currentLevel}"]`);
            newCard.classList.add('unlocked-animation');
            setTimeout(() => newCard.classList.remove('unlocked-animation'), 2000);
        }
    }

    saveProgress() {
        localStorage.setItem('gamePortalProgress', this.currentLevel);
    }

    loadProgress() {
        const saved = localStorage.getItem('gamePortalProgress');
        if (saved) {
            this.currentLevel = Math.min(parseInt(saved), this.totalLevels);
        }
    }

    bindEvents() {
        // Кнопка разблокировки следующего уровня (для демо)
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ') {
                e.preventDefault();
                this.unlockNextLevel();
            }
        });

        // Инструкция
        document.querySelector('.progress-text').title = 'Нажми ПРОБЕЛ для разблокировки следующего уровня';
    }
}

// Запуск портала
const portal = new GamePortal();
