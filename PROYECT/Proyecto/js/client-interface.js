// Funcionalidad específica del panel de cliente
function initializeClientInterface() {
    setupClientSidebar();
    setupClientNavigation();
    setupClientEventListeners();
    showNotification('Bienvenido a tu panel de cliente', 'success');
}

// Configurar sidebar del cliente
function setupClientSidebar() {
    const sidebarToggle = document.getElementById('clientSidebarToggle');
    const sidebar = document.getElementById('clientSidebar');
    const mainContent = document.getElementById('clientMainContent');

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

// Configurar navegación del cliente
function setupClientNavigation() {
    const navLinks = document.querySelectorAll('#clientInterface .nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            if (sectionId) {
                showClientSection(sectionId);
                updateActiveNavLink('client', this);
            }
        });
    });
}

// Mostrar sección específica del cliente
function showClientSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('#clientInterface .content-section').forEach(section => {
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

// Actualizar enlace de navegación activo
function updateActiveNavLink(interfaceType, activeLink) {
    const selector = `#${interfaceType}Interface .nav-link`;

    document.querySelectorAll(selector).forEach(link => {
        link.classList.remove('active');
    });

    activeLink.classList.add('active');
}

// Configurar event listeners específicos del cliente
function setupClientEventListeners() {
    // Botón de salir
    const returnButton = document.getElementById('returnToWelcomeFromClient');
    if (returnButton) {
        returnButton.addEventListener('click', returnToWelcome);
    }

    // Formularios específicos
    const tripPlannerForm = document.getElementById('trip-planner-form');
    const profileForm = document.getElementById('client-profile-form');

    if (tripPlannerForm) {
        tripPlannerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleTripPlannerSubmission(this);
        });
    }

    if (profileForm) {
        profileForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleProfileUpdate(this);
        });
    }
}

// Manejar envío del planificador de viajes
function handleTripPlannerSubmission(form) {
    const formData = new FormData(form);
    const destination = formData.get('destination') || 'Destino no especificado';

    showNotification(`Itinerario para ${destination} generado con IA`, 'success');

    // Aquí iría la lógica real de generación de itinerario
    // Por ahora simulamos un retraso de procesamiento
    setTimeout(() => {
        showNotification('¡Tu itinerario está listo! Revisa la sección "Mis Viajes"', 'success');
    }, 2000);
}

// Manejar actualización de perfil
function handleProfileUpdate(form) {
    showNotification('Perfil actualizado correctamente', 'success');

    // Aquí iría la lógica real de actualización
    // Por ahora solo mostramos la notificación
}