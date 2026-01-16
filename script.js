// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const faqQuestions = document.querySelectorAll('.faq-question');
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const travelForm = document.getElementById('travelForm');
    const header = document.querySelector('.header');
    
    // Переключение мобильного меню
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Закрытие меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Аккордеон для FAQ
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            // Переключение активного состояния для текущего вопроса
            this.classList.toggle('active');
            
            // Находим соответствующий ответ
            const answer = this.nextElementSibling;
            
            // Закрываем все другие открытые ответы
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.nextElementSibling.classList.remove('open');
                }
            });
            
            // Переключаем видимость ответа
            if (answer.classList.contains('open')) {
                answer.classList.remove('open');
            } else {
                answer.classList.add('open');
            }
        });
    });
    
    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Показать/скрыть кнопку "Наверх"
    window.addEventListener('scroll', function() {
        // Кнопка "Наверх"
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
        
        // Фиксированная шапка с тенью
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Подсветка активного раздела в навигации
        let currentSection = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Прокрутка к верху страницы
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Валидация формы
    travelForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const nameError = nameInput.nextElementSibling;
        const emailError = emailInput.nextElementSibling;
        
        // Валидация имени
        if (nameInput.value.trim().length < 2) {
            nameError.textContent = 'Имя должно содержать не менее 2 символов';
            nameInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            nameError.textContent = '';
            nameInput.style.borderColor = '#ddd';
        }
        
        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = 'Введите корректный email адрес';
            emailInput.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            emailError.textContent = '';
            emailInput.style.borderColor = '#ddd';
        }
        
        // Если форма валидна, отправляем (имитация)
        if (isValid) {
            const submitBtn = travelForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;
            
            // Имитация отправки на сервер
            setTimeout(() => {
                alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
                travelForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
    
    // Валидация в реальном времени
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    
    nameInput.addEventListener('input', function() {
        if (this.value.trim().length >= 2) {
            this.style.borderColor = '#2ecc71';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
    
    emailInput.addEventListener('input', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(this.value)) {
            this.style.borderColor = '#2ecc71';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
    
    // Форма подписки в футере
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value) {
                emailInput.value = '';
                alert('Спасибо за подписку!');
            }
        });
    }
    
    // Анимация при прокрутке
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами для анимации при прокрутке
    document.querySelectorAll('.destination-card, .gallery-item, .faq-item').forEach(el => {
        observer.observe(el);
    });
});