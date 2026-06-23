document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // ALTERNÂNCIA DE TEMA (Modo Claro/Escuro)
    // Permite ao usuário escolher o tema visual do site
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    const body = document.documentElement; // Usamos a tag html para aplicar o data-theme

    // Verifica no localStorage se o usuário já havia escolhido um tema na última visita
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
    }

    // Altera o tema e salva a preferência no localStorage ao clicar no botão
    themeToggleBtn.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('portfolio-theme', 'light');
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('portfolio-theme', 'dark');
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        }
    });

    // ==========================================
    // MENU MOBILE (Responsividade)
    // Controla a exibição do menu lateral em telas menores
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fecha o menu mobile automaticamente após clicar em um link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ==========================================
    // DESTAQUE DINÂMICO NO MENU (Scroll Spy)
    // Usa a API IntersectionObserver para mudar a aba ativa no menu conforme o usuário rola a página
    // ==========================================
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -80% 0px', // Dispara quando a seção atinge o topo (20%) da tela
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                // Remove a classe ativa de todos os links do menu
                navItems.forEach(item => item.classList.remove('active'));
                // Adiciona a classe ativa apenas no link da seção atual
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // ==========================================
    // VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO DE CONTATO
    // Verifica se os dados estão preenchidos antes de simular o envio.
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    // Expressão regular (Regex) para validar o formato de um e-mail válido (ex: teste@teste.com)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio real do formulário (que recarregaria a página)

        let isValid = true;

        // Captura os elementos do formulário
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        // Validação do campo Nome
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Por favor, informe seu nome.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Validação do campo E-mail
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Por favor, informe seu e-mail.');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, 'Por favor, informe um e-mail válido.');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Validação do campo Mensagem
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Por favor, escreva uma mensagem.');
            isValid = false;
        } else {
            clearError(messageInput);
        }

        // Simulação do envio: se todos os campos forem válidos, exibe mensagem de sucesso
        if (isValid) {
            // Exibe a modal (caixa) de sucesso
            successModal.classList.add('show');
            
            // Limpa todos os campos do formulário para um novo envio
            contactForm.reset();
        }
    });

    // Evento de clique para fechar a Modal de Sucesso
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('show');
    });

    // Permite fechar a Modal clicando na parte escura fora da caixa
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('show');
        }
    });

    // Funções auxiliares para adicionar mensagens de erro nos campos
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMsg = formGroup.querySelector('.error-msg');
        formGroup.classList.add('error');
        errorMsg.textContent = message;
    }

    function clearError(input) {
        const formGroup = input.parentElement;
        const errorMsg = formGroup.querySelector('.error-msg');
        formGroup.classList.remove('error');
        errorMsg.textContent = '';
    }
    
    // Limpa a mensagem de erro no momento em que o usuário começa a digitar no campo
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            clearError(input);
        });
    });
});