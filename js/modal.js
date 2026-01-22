class MultiStepModal {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 5;
        this.formData = {};
        
        this.init();
    }
    
    init() {
        this.createModal();
        this.bindEvents();
    }
    
    createModal() {
        const modalHTML = `
            <div class="modal-overlay" id="multiStepModal">
                <div class="modal-container">
                    <div class="modal-header">
                        <button class="modal-close" id="modalClose">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        
                        <div class="progress-container">
                            <div class="progress-bar">
                                <div class="progress-fill" id="progressFill"></div>
                            </div>
                            <div class="progress-text" id="progressText">Step: 1/5</div>
                        </div>
                    </div>
                    
                    <div class="modal-content">
                        <!-- Левая секция с консультантом -->
                        <div class="consultant-section">
                            <img src="./assets/consultant-avatar.jpg" alt="Андрей Морозов" class="consultant-avatar" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiM0Mjg1ZjQiLz4KPHN2ZyB4PSIyNCIgeT0iMjAiIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CjxwYXRoIGQ9Ik0xMiAyQzEzLjEgMiAxNCAyLjkgMTQgNEMxNCA1LjEgMTMuMSA2IDEyIDZDMTAuOSA2IDEwIDUuMSAxMCA0QzEwIDIuOSAxMC45IDIgMTIgMlpNMjEgOVYyMkgxOVYxNkgxM1YyMkgxMVY5QzExIDguNDUgMTEuNDUgOCAxMiA4SDE2QzE2LjU1IDggMTcgOC40NSAxNyA5WiIvPgo8L3N2Zz4KPC9zdmc+'">
                            <div class="consultant-info">
                                <div class="consultant-name">Андрей Морозов</div>
                                <div class="consultant-role">Кредитный консультант</div>
                            </div>
                            <div class="consultant-message">
                                Ответьте на несколько простых вопросов, чтобы наш кредитный консультант мог подобрать для вас оптимальный вариант.
                            </div>
                        </div>
                        
                        <!-- Правая секция с формой -->
                        <div class="form-section">
                            <!-- Шаг 1: Сумма кредитов -->
                            <div class="step-content active" data-step="1">
                                <h3 class="step-title">Какая сумма ваших кредитов?</h3>
                                <p class="step-subtitle">Сможем вам помочь, если сумма ваших долгов более 400 тыс. рублей</p>
                                
                                <div class="form-options">
                                    <div class="form-option">
                                        <input type="radio" id="amount1" name="creditAmount" value="До 400 000 руб. (Не сможем вам помочь)">
                                        <label for="amount1" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            До 400 000 руб. (Не сможем вам помочь)
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="amount2" name="creditAmount" value="От 400 000 руб. до 500 000 руб.">
                                        <label for="amount2" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            От 400 000 руб. до 500 000 руб.
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="amount3" name="creditAmount" value="От 500 000 руб. до 1 000 000 руб.">
                                        <label for="amount3" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            От 500 000 руб. до 1 000 000 руб.
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="amount4" name="creditAmount" value="Более 1 000 000 руб.">
                                        <label for="amount4" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            Более 1 000 000 руб.
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Шаг 2: Количество кредитов -->
                            <div class="step-content" data-step="2">
                                <h3 class="step-title">Сколько у вас активных кредитов?</h3>
                                <p class="step-subtitle">Укажите количество кредитов, которые вы хотите рефинансировать</p>
                                
                                <div class="form-options">
                                    <div class="form-option">
                                        <input type="radio" id="count1" name="creditCount" value="1 кредит">
                                        <label for="count1" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            1 кредит
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="count2" name="creditCount" value="2-3 кредита">
                                        <label for="count2" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            2-3 кредита
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="count3" name="creditCount" value="4-5 кредитов">
                                        <label for="count3" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            4-5 кредитов
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="count4" name="creditCount" value="Более 5 кредитов">
                                        <label for="count4" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            Более 5 кредитов
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Шаг 3: Цель рефинансирования -->
                            <div class="step-content" data-step="3">
                                <h3 class="step-title">Какая ваша основная цель?</h3>
                                <p class="step-subtitle">Выберите одну или несколько целей рефинансирования</p>
                                
                                <div class="form-options">
                                    <div class="form-option">
                                        <input type="checkbox" id="goal1" name="goals" value="Снизить ежемесячный платеж">
                                        <label for="goal1" class="form-option-label">
                                            <div class="form-option-checkbox"></div>
                                            Снизить ежемесячный платеж
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="checkbox" id="goal2" name="goals" value="Объединить все кредиты в один">
                                        <label for="goal2" class="form-option-label">
                                            <div class="form-option-checkbox"></div>
                                            Объединить все кредиты в один
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="checkbox" id="goal3" name="goals" value="Получить дополнительные деньги">
                                        <label for="goal3" class="form-option-label">
                                            <div class="form-option-checkbox"></div>
                                            Получить дополнительные деньги
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="checkbox" id="goal4" name="goals" value="Улучшить кредитную историю">
                                        <label for="goal4" class="form-option-label">
                                            <div class="form-option-checkbox"></div>
                                            Улучшить кредитную историю
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Шаг 4: Доход -->
                            <div class="step-content" data-step="4">
                                <h3 class="step-title">Какой у вас ежемесячный доход?</h3>
                                <p class="step-subtitle">Укажите ваш средний доход для расчета возможностей рефинансирования</p>
                                
                                <div class="form-options">
                                    <div class="form-option">
                                        <input type="radio" id="income1" name="income" value="До 30 000 руб.">
                                        <label for="income1" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            До 30 000 руб.
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="income2" name="income" value="30 000 - 50 000 руб.">
                                        <label for="income2" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            30 000 - 50 000 руб.
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="income3" name="income" value="50 000 - 100 000 руб.">
                                        <label for="income3" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            50 000 - 100 000 руб.
                                        </label>
                                    </div>
                                    <div class="form-option">
                                        <input type="radio" id="income4" name="income" value="Более 100 000 руб.">
                                        <label for="income4" class="form-option-label">
                                            <div class="form-option-radio"></div>
                                            Более 100 000 руб.
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Шаг 5: Контактные данные -->
                            <div class="step-content" data-step="5">
                                <h3 class="step-title">Как с вами связаться?</h3>
                                <p class="step-subtitle">Оставьте контакты, чтобы наш специалист мог связаться с вами</p>
                                
                                <div class="form-options">
                                    <div class="consultation-form-fields">
                                        <input type="text" class="form-input" placeholder="Ваше имя" name="clientName" required>
                                        <input type="tel" id="modal-phone" class="form-input" name="clientPhone" required>
                                    </div>
                                    
                                    <div class="form-checkbox-wrapper">
                                        <div class="form-checkbox">
                                            <input type="checkbox" id="modal-privacy-agreement" name="privacyAgreement" required>
                                            <div class="form-checkbox-custom"></div>
                                        </div>
                                        <label for="modal-privacy-agreement" class="form-checkbox-label">
                                            Я согласен(на) с <a href="#" target="_blank">политикой конфиденциальности</a>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Навигация -->
                            <div class="modal-navigation">
                                <button class="nav-button prev-button" id="prevButton" disabled>
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                    Назад
                                </button>
                                
                                <button class="nav-button next-button" id="nextButton">
                                    Далее
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
    
    bindEvents() {
        // Открытие модального окна
        const openButtons = document.querySelectorAll('.btn-hero, .debt-warning-btn, .savings-btn, .debt-opportunity-btn');
        openButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal();
            });
        });
        
        // Открытие модального окна от синей карточки "Заполнить заявку"
        const stepCardBlue = document.querySelector('.step-card-blue');
        if (stepCardBlue) {
            stepCardBlue.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal();
            });
        }
        
        // Закрытие модального окна
        document.getElementById('modalClose').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.getElementById('multiStepModal').addEventListener('click', (e) => {
            if (e.target.id === 'multiStepModal') {
                this.closeModal();
            }
        });
        
        // Навигация
        document.getElementById('prevButton').addEventListener('click', () => {
            this.prevStep();
        });
        
        document.getElementById('nextButton').addEventListener('click', () => {
            this.nextStep();
        });
        
        // Отслеживание изменений в форме
        document.addEventListener('change', (e) => {
            if (e.target.closest('#multiStepModal')) {
                this.updateFormData();
                this.updateNavigationState();
            }
        });
        
        // Закрытие по Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('multiStepModal').classList.contains('active')) {
                this.closeModal();
            }
        });
    }
    
    openModal() {
        document.getElementById('multiStepModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeModal() {
        document.getElementById('multiStepModal').classList.remove('active');
        document.body.style.overflow = '';
    }
    
    nextStep() {
        if (this.currentStep < this.totalSteps) {
            // Валидация текущего шага
            if (!this.validateCurrentStep()) {
                return;
            }
            
            this.currentStep++;
            this.updateStep();
        } else if (this.currentStep === this.totalSteps) {
            // Отправка заявки на последнем шаге
            if (!this.validateCurrentStep()) {
                return;
            }
            
            this.submitForm();
        }
    }
    
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStep();
        }
    }
    
    updateStep() {
        // Обновление контента
        document.querySelectorAll('.step-content').forEach(step => {
            step.classList.remove('active');
        });
        
        document.querySelector(`[data-step="${this.currentStep}"]`).classList.add('active');
        
        // Обновление прогресс-бара
        const progressPercent = (this.currentStep / this.totalSteps) * 100;
        document.getElementById('progressFill').style.width = `${progressPercent}%`;
        document.getElementById('progressText').textContent = `Step: ${this.currentStep}/${this.totalSteps}`;
        
        // Обновление навигации
        this.updateNavigationState();
        
        // Инициализация intl-tel-input для модального окна
        if (this.currentStep === 5) {
            setTimeout(() => {
                this.initModalPhoneInput();
            }, 100);
        }
    }
    
    updateNavigationState() {
        const prevButton = document.getElementById('prevButton');
        const nextButton = document.getElementById('nextButton');
        
        // Кнопка "Назад"
        prevButton.disabled = this.currentStep === 1;
        
        // Кнопка "Далее"
        const isValid = this.validateCurrentStep();
        nextButton.disabled = !isValid;
        
        // Изменение текста кнопки на последнем шаге
        if (this.currentStep === this.totalSteps) {
            nextButton.textContent = 'Отправить заявку';
            nextButton.style.display = 'flex';
        } else {
            nextButton.style.display = 'flex';
            nextButton.innerHTML = `
                Далее
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
        }
    }
    
    validateCurrentStep() {
        const currentStepElement = document.querySelector(`[data-step="${this.currentStep}"]`);
        
        if (this.currentStep <= 4) {
            // Для шагов с радио-кнопками
            const radioInputs = currentStepElement.querySelectorAll('input[type="radio"]');
            if (radioInputs.length > 0) {
                return Array.from(radioInputs).some(input => input.checked);
            }
            
            // Для шагов с чекбоксами
            const checkboxInputs = currentStepElement.querySelectorAll('input[type="checkbox"]');
            if (checkboxInputs.length > 0) {
                return Array.from(checkboxInputs).some(input => input.checked);
            }
        }
        
        if (this.currentStep === 5) {
            // Валидация контактных данных с чекбоксом
            const nameInput = currentStepElement.querySelector('input[name="clientName"]');
            const phoneInput = currentStepElement.querySelector('input[name="clientPhone"]');
            const privacyCheckbox = currentStepElement.querySelector('input[name="privacyAgreement"]');
            
            return nameInput.value.trim() && phoneInput.value.trim() && privacyCheckbox.checked;
        }
        
        return true;
    }
    
    updateFormData() {
        const modal = document.getElementById('multiStepModal');
        const inputs = modal.querySelectorAll('input');
        
        inputs.forEach(input => {
            if (input.type === 'radio' && input.checked) {
                this.formData[input.name] = input.value;
            } else if (input.type === 'checkbox') {
                if (!this.formData[input.name]) {
                    this.formData[input.name] = [];
                }
                if (input.checked && !this.formData[input.name].includes(input.value)) {
                    this.formData[input.name].push(input.value);
                } else if (!input.checked) {
                    const index = this.formData[input.name].indexOf(input.value);
                    if (index > -1) {
                        this.formData[input.name].splice(index, 1);
                    }
                }
            } else if (input.type === 'text' || input.type === 'tel' || input.type === 'email') {
                if (input.name) {
                    this.formData[input.name] = input.value;
                }
            } else if (input.type === 'checkbox' && input.name === 'privacyAgreement') {
                this.formData[input.name] = input.checked;
            }
        });
    }
    
    resetForm() {
        this.currentStep = 1;
        this.formData = {};
        
        // Если форма была заменена на сообщение об успехе, восстанавливаем её
        const modal = document.getElementById('multiStepModal');
        const formSection = modal.querySelector('.form-section');
        if (!modal.querySelector('.step-content')) {
            // Пересоздаем модальное окно
            modal.remove();
            this.createModal();
            this.bindEvents();
            return;
        }
        
        // Сброс всех полей
        const inputs = modal.querySelectorAll('input');
        inputs.forEach(input => {
            if (input.type === 'radio' || input.type === 'checkbox') {
                input.checked = false;
            } else {
                input.value = '';
            }
        });
        
        // Возврат к первому шагу
        this.updateStep();
    }
    
    submitForm() {
        // Собираем все данные формы
        this.updateFormData();
        
        // Здесь можно добавить отправку данных на сервер
        console.log('Отправка данных формы:', this.formData);
        
        // Показываем сообщение об успехе
        this.showSuccessMessage();
    }
    
    showSuccessMessage() {
        const formSection = document.querySelector('.form-section');
        
        // Заменяем содержимое на сообщение об успехе
        formSection.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; height: 400px;">
                <div style="width: 80px; height: 80px; background: #4285f4; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                </div>
                <h3 style="color: #1a1a1a; margin-bottom: 10px; font-size: 24px; font-weight: 700;">Заявка отправлена!</h3>
                <p style="color: #666; margin-bottom: 20px; font-size: 16px; line-height: 1.5;">Мы получили вашу заявку и уже подбираем оптимальные варианты рефинансирования.</p>
                <p style="color: #666; font-size: 14px;">Наш специалист свяжется с вами в течение 15 минут.</p>
            </div>
        `;
        
        // Автоматическое закрытие через 3 секунды
        setTimeout(() => {
            this.closeModal();
            this.resetForm();
        }, 3000);
    }
    
    initModalPhoneInput() {
        const modalPhoneInput = document.querySelector("#modal-phone");
        if (!modalPhoneInput || modalPhoneInput.hasAttribute('data-iti-initialized')) {
            return;
        }
        
        // Отмечаем, что поле уже инициализировано
        modalPhoneInput.setAttribute('data-iti-initialized', 'true');
        
        setTimeout(() => modalPhoneInput.style.paddingLeft = "80px", 0);

        const iti = window.intlTelInput(modalPhoneInput, {
            initialCountry: "ru",
            preferredCountries: ["ru", "by", "ua", "kz", "am", "az", "ge", "tj", "uz", "kg"],
            separateDialCode: true,
            autoPlaceholder: "aggressive",
            formatOnDisplay: true,
            nationalMode: false,
            allowDropdown: true,
            countrySearch: true,
            loadUtils: () => import("https://cdn.jsdelivr.net/npm/intl-tel-input@25.15.0/build/js/utils.js")
        });

        // Стилизация под дизайн формы
        const itiContainer = modalPhoneInput.parentNode;
        itiContainer.classList.add('iti-styled');
        
        // Валидация при изменении
        modalPhoneInput.addEventListener('blur', function() {
            if (iti.isValidNumber()) {
                modalPhoneInput.classList.remove('error');
                modalPhoneInput.classList.add('valid');
            } else {
                modalPhoneInput.classList.remove('valid');
                if (modalPhoneInput.value.trim()) {
                    modalPhoneInput.classList.add('error');
                }
            }
        });

        // Очистка классов при фокусе
        modalPhoneInput.addEventListener('focus', function() {
            modalPhoneInput.classList.remove('error', 'valid');
        });

        // Сохраняем ссылку на API
        this.modalPhoneIti = iti;
    }
}

// Инициализация модального окна при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new MultiStepModal();
});