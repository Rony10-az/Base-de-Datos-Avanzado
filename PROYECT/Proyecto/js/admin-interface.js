// Funcionalidad específica del panel de administrador
function initializeAdminInterface() {
    setupAdminSidebar();
    setupAdminNavigation();
    setupAdminEventListeners();
    showNotification('Acceso de administrador confirmado', 'success');
}

// Configurar sidebar del administrador
function setupAdminSidebar() {
    const sidebarToggle = document.getElementById('adminSidebarToggle');
    const sidebar = document.getElementById('adminSidebar');
    const mainContent = document.getElementById('adminMainContent');

    if (sidebarToggle && sidebar && mainContent) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('show');
            mainContent.classList.toggle('with-sidebar');
        });

        // Cerrar sidebar al hacer clic fuera (mobile)
        document.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                if (!e.target.closest('.sidebar') && !e.target.closest('.sidebar-toggle')) {
                    sidebar.classList.remove('show');
                }
            }
        });
    }

    // Mostrar sidebar en desktop
    if (window.innerWidth > 768) {
        sidebar.classList.add('show');
        mainContent.classList.add('with-sidebar');
    }
}

// Configurar navegación del administrador
function setupAdminNavigation() {
    const navLinks = document.querySelectorAll('#adminInterface .nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            if (sectionId) {
                showAdminSection(sectionId);
                updateActiveNavLink('admin', this);
            }
        });
    });
}

// Mostrar sección específica del administrador
function showAdminSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('#adminInterface .content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar sección específica
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');

        // Añadir animación
        const animateElement = targetSection.querySelector('.animate-fade-in');
        if (animateElement) {
            animateElement.style.animation = 'none';
            setTimeout(() => {
                animateElement.style.animation = 'fadeIn 0.5s ease-out';
            }, 10);
        }
    }
}

// Configurar event listeners específicos del administrador
function setupAdminEventListeners() {
    // Botón de salir
    const returnButton = document.getElementById('returnToWelcomeFromAdmin');
    if (returnButton) {
        returnButton.addEventListener('click', returnToWelcome);
    }

    // Botón agregar usuario
    const addUserBtn = document.getElementById('addUserBtn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', handleAddUser);
    }

    // Formularios específicos
    const systemSettingsForm = document.getElementById('system-settings-form');

    if (systemSettingsForm) {
        systemSettingsForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleSystemSettingsUpdate(this);
        });
    }
}

// Manejar agregar usuario
function handleAddUser() {
    showNotification('Funcionalidad de agregar usuario activada', 'success');

    // Aquí iría la lógica para mostrar un modal/formulario de nuevo usuario
    // Por ahora solo mostramos la notificación
}

// Manejar actualización de configuración del sistema
function handleSystemSettingsUpdate(form) {
    showNotification('Configuración del sistema actualizada', 'success');

    // Aquí iría la lógica real de actualización
    // Por ahora solo mostramos la notificación
}

// Funciones específicas de gestión de usuarios
function suspendUser(userId) {
    if (confirm('¿Estás seguro de que quieres suspender este usuario?')) {
        showNotification(`Usuario ${userId} suspendido`, 'warning');
        // Lógica real de suspensión
    }
}

function activateUser(userId) {
    showNotification(`Usuario ${userId} activado`, 'success');
    // Lógica real de activación
}