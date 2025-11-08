// Funcionalidad específica de la pantalla de bienvenida
function initializeWelcomeScreen() {
    createParticles();
    setupWelcomeEventListeners();
}

// Crear partículas animadas
function createParticles() {
    const particlesContainer = document.getElementById('particlesContainer');
    if (!particlesContainer) return;

    particlesContainer.innerHTML = '';
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 10 + 5;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.top = `${top}%`;
        particle.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(particle);
    }
}

// Configurar event listeners de la pantalla de bienvenida
function setupWelcomeEventListeners() {
    // Selección de rol
    document.querySelectorAll('.role-card').forEach(card => {
        card.addEventListener('click', function () {
            const role = this.getAttribute('data-role');
            showRoleDetails(role);
        });
    });

    // Botón volver a roles
    const backToRoles = document.getElementById('backToRoles');
    if (backToRoles) {
        backToRoles.addEventListener('click', showRoleSelection);
    }

    // Botones de entrada a interfaces
    const enterAsGuest = document.getElementById('enterAsGuest');
    const enterAsClient = document.getElementById('enterAsClient');
    const enterAsAdmin = document.getElementById('enterAsAdmin');

    if (enterAsGuest) {
        enterAsGuest.addEventListener('click', () => enterInterface('guest'));
    }
    if (enterAsClient) {
        enterAsClient.addEventListener('click', () => enterInterface('client'));
    }
    if (enterAsAdmin) {
        enterAsAdmin.addEventListener('click', () => enterInterface('admin'));
    }
}

// Mostrar detalles de rol
function showRoleDetails(role) {
    AppState.currentRole = role;
    const roleSelection = document.getElementById('roleSelection');
    const backToRoles = document.getElementById('backToRoles');

    if (roleSelection) roleSelection.style.display = 'none';

    // Ocultar todos los detalles
    document.querySelectorAll('.role-details').forEach(detail => {
        detail.classList.remove('active');
    });

    // Mostrar detalle específico
    const roleDetails = document.getElementById(role + 'Details');
    if (roleDetails) {
        roleDetails.classList.add('active');
    }

    if (backToRoles) backToRoles.classList.add('show');
}

// Volver a selección de roles
function showRoleSelection() {
    document.querySelectorAll('.role-details').forEach(detail => {
        detail.classList.remove('active');
    });

    const roleSelection = document.getElementById('roleSelection');
    const backToRoles = document.getElementById('backToRoles');

    if (roleSelection) roleSelection.style.display = 'flex';
    if (backToRoles) backToRoles.classList.remove('show');

    AppState.currentRole = null;
}

// Entrar a una interfaz específica
function enterInterface(interfaceType) {
    AppState.currentInterface = interfaceType;

    // Ocultar pantalla de bienvenida
    const welcomeScreen = document.getElementById('welcomeScreen');
    if (welcomeScreen) welcomeScreen.classList.add('hidden');

    // Mostrar interfaz correspondiente
    setTimeout(() => {
        switchToInterface(interfaceType);
    }, 1000);
}