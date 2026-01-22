// Инициализация слайдера партнерских банков
document.addEventListener('DOMContentLoaded', function() {
    // Проверяем, что Swiper загружен
    if (typeof Swiper === 'undefined') {
        console.error('Swiper library is not loaded');
        return;
    }

    // Инициализация слайдера партнерских банков
    const partnersSlider = new Swiper('.partners-slider .swiper', {
        // Основные настройки
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        centeredSlides: false,
        
        // Автопроигрывание
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        
        // Эффекты
        effect: 'slide',
        speed: 600,
        
        // Навигация
        navigation: {
            nextEl: '.partners-slider-next',
            prevEl: '.partners-slider-prev',
        },
        
        // Пагинация
        pagination: {
            el: '.partners-slider-pagination',
            clickable: true,
            dynamicBullets: false,
        },
        
        // Адаптивные брейкпоинты
        breakpoints: {
            // Мобильные устройства
            320: {
                slidesPerView: 1,
                spaceBetween: 15,
            },
            // Планшеты
            768: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            // Десктоп
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            // Большие экраны
            1200: {
                slidesPerView: 4,
                spaceBetween: 30,
            }
        },
        
        // Дополнительные настройки
        grabCursor: true,
        watchOverflow: true,
        
        // Обработчики событий
        on: {
            init: function() {
                console.log('Partners banks slider initialized');
            },
            slideChange: function() {
                // Добавляем анимацию при смене слайда
                const activeSlide = this.slides[this.activeIndex];
                if (activeSlide) {
                    const bankCard = activeSlide.querySelector('.bank-card');
                    if (bankCard) {
                        bankCard.style.transform = 'scale(1.02)';
                        setTimeout(() => {
                            bankCard.style.transform = 'scale(1)';
                        }, 300);
                    }
                }
            },
            touchStart: function() {
                // Останавливаем автопроигрывание при касании
                this.autoplay.stop();
            },
            touchEnd: function() {
                // Возобновляем автопроигрывание после касания
                setTimeout(() => {
                    this.autoplay.start();
                }, 2000);
            }
        }
    });

    // Дополнительная функциональность
    
    // Пауза автопроигрывания при наведении на слайдер
    const sliderContainer = document.querySelector('.partners-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            partnersSlider.autoplay.stop();
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            partnersSlider.autoplay.start();
        });
    }

    // Управление с клавиатуры
    document.addEventListener('keydown', function(e) {
        if (!sliderContainer) return;
        
        const sliderRect = sliderContainer.getBoundingClientRect();
        const isSliderVisible = sliderRect.top < window.innerHeight && sliderRect.bottom > 0;
        
        if (isSliderVisible) {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    partnersSlider.slidePrev();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    partnersSlider.slideNext();
                    break;
            }
        }
    });

    // Анимация появления карточек при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bankCards = entry.target.querySelectorAll('.bank-card');
                bankCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Наблюдаем за секцией партнерских банков
    const partnersSection = document.querySelector('.partners-banks');
    if (partnersSection) {
        // Изначально скрываем карточки для анимации
        const bankCards = partnersSection.querySelectorAll('.bank-card');
        bankCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        observer.observe(partnersSection);
    }

    // Глобальный доступ к слайдеру для отладки
    window.partnersSlider = partnersSlider;
});