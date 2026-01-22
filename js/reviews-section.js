// Инициализация Swiper для секции отзывов
document.addEventListener('DOMContentLoaded', function() {
    const reviewsSwiper = new Swiper('.reviews-swiper', {
        // Основные параметры
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        
        // Адаптивные брейкпоинты
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 24,
            },
            1024: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
        },
        
        // Навигация
        navigation: {
            nextEl: '.reviews-next',
            prevEl: '.reviews-prev',
        },
        
        // Эффекты
        effect: 'slide',
        speed: 600,
        
        // Доступность
        a11y: {
            prevSlideMessage: 'Предыдущий отзыв',
            nextSlideMessage: 'Следующий отзыв',
            firstSlideMessage: 'Первый отзыв',
            lastSlideMessage: 'Последний отзыв',
        },
        
        // Обработчики событий
        on: {
            init: function() {
                console.log('Reviews Swiper initialized');
            },
            slideChange: function() {
                // Можно добавить аналитику или другие действия при смене слайда
            }
        }
    });
    
    // Пауза автопрокрутки при наведении на карточки
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            reviewsSwiper.autoplay.stop();
        });
        
        card.addEventListener('mouseleave', () => {
            reviewsSwiper.autoplay.start();
        });
    });
});