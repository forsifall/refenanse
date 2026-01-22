// Анимации для секции "3 простых шага"
class StepsAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        // Запускаем анимации при загрузке страницы
        document.addEventListener('DOMContentLoaded', () => {
            this.setupIntersectionObserver();
        });
    }
    
    setupIntersectionObserver() {
        // Создаем наблюдатель для отслеживания появления секции в viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startStepsAnimation();
                    // Отключаем наблюдатель после первого запуска
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3, // Запускаем анимацию когда 30% секции видно
            rootMargin: '0px 0px -100px 0px' // Небольшой отступ снизу
        });
        
        // Начинаем наблюдение за секцией
        const stepsSection = document.querySelector('.refinancing-steps');
        if (stepsSection) {
            observer.observe(stepsSection);
        }
    }
    
    startStepsAnimation() {
        const stepsSection = document.querySelector('.refinancing-steps');
        const stepsBadge = document.querySelector('.steps-badge');
        const stepsTitle = document.querySelector('.steps-main-title');
        const stepCards = document.querySelectorAll('.step-card');
        
        if (!stepsSection) return;
        
        // Показываем секцию
        stepsSection.classList.add('section-visible');
        
        // Анимируем заголовок и бейдж
        setTimeout(() => {
            if (stepsBadge) stepsBadge.classList.add('animate-in');
        }, 200);
        
        setTimeout(() => {
            if (stepsTitle) stepsTitle.classList.add('animate-in');
        }, 400);
        
        // Анимируем карточки по очереди
        stepCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-in');
            }, 600 + (index * 200)); // Задержка 200ms между карточками
        });
        
        // Добавляем дополнительные эффекты после завершения анимации
        setTimeout(() => {
            this.enableHoverEffects();
        }, 600 + (stepCards.length * 200) + 600);
    }
    
    enableHoverEffects() {
        const stepCards = document.querySelectorAll('.step-card');
        
        stepCards.forEach(card => {
            // Добавляем класс для активации hover-эффектов
            card.classList.add('hover-enabled');
            
            // Дополнительные эффекты при наведении
            card.addEventListener('mouseenter', () => {
                if (card.classList.contains('step-card-blue')) {
                    card.style.transform = 'translateY(-8px) scale(1.03)';
                    card.style.boxShadow = '0 12px 40px rgba(37, 99, 235, 0.5)';
                } else {
                    card.style.transform = 'translateY(-8px) scale(1.02)';
                    card.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.15)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (card.classList.contains('step-card-blue')) {
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.boxShadow = '0 4px 20px rgba(37, 99, 235, 0.3)';
                } else {
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.06)';
                }
            });
        });
    }
    
    // Метод для принудительного запуска анимации (для тестирования)
    forceStartAnimation() {
        this.startStepsAnimation();
    }
    
    // Метод для сброса анимации
    resetAnimation() {
        const stepsSection = document.querySelector('.refinancing-steps');
        const stepsBadge = document.querySelector('.steps-badge');
        const stepsTitle = document.querySelector('.steps-main-title');
        const stepCards = document.querySelectorAll('.step-card');
        
        if (stepsSection) stepsSection.classList.remove('section-visible');
        if (stepsBadge) stepsBadge.classList.remove('animate-in');
        if (stepsTitle) stepsTitle.classList.remove('animate-in');
        
        stepCards.forEach(card => {
            card.classList.remove('animate-in', 'hover-enabled');
            card.style.transform = '';
            card.style.boxShadow = '';
        });
    }
}

// Инициализация анимаций
const stepsAnimations = new StepsAnimations();

// Глобальные методы для тестирования (можно удалить в продакшене)
window.startStepsAnimation = () => stepsAnimations.forceStartAnimation();
window.resetStepsAnimation = () => stepsAnimations.resetAnimation();