// Estado global de la aplicación
const AppState = {
    currentInterface: null,
    currentRole: null,
    userData: null
};

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', function () {
    loadWelcomeScreen();
    setupGlobalEventListeners();
});

// Cargar pantalla de bienvenida
function loadWelcomeScreen() {
    fetch('components/welcome-screen.html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('welcome-screen-container').innerHTML = html;
            initializeWelcomeScreen();
        })
        .catch(error => console.error('Error cargando pantalla de bienvenida:', error));
}

// Configurar event listeners globales
function setupGlobalEventListeners() {
    // Manejar clics en botones de acción
    document.addEventListener('click', function (e) {
        const button = e.target.closest('button');
        if (!button) return;

        // Manejar botones de formularios
        if (button.type === 'submit') {
            e.preventDefault();
            handleFormSubmission(button.form);
        }

        // Manejar botones de acción específicos
        if (button.textContent.includes('Ver') && button.classList.contains('btn-outline-primary')) {
            showNotification('Abriendo detalles...', 'success');
        } else if (button.textContent.includes('Editar')) {
            showNotification('Modo edición activado', 'success');
        } else if (button.textContent.includes('Eliminar') || button.textContent.includes('Suspender')) {
            showNotification('Acción completada', 'warning');
        }
    });

    // Manejar responsive
    window.addEventListener('resize', handleResponsiveLayout);
}

// Manejar envío de formularios
function handleFormSubmission(form) {
    showNotification('Datos guardados correctamente', 'success');
    // Aquí se agregaría la lógica real de envío de formularios
}

// Manejar diseño responsive
function handleResponsiveLayout() {
    if (window.innerWidth > 768) {
        if (AppState.currentInterface === 'client') {
            document.getElementById('clientSidebar').classList.add('show');
            document.getElementById('clientMainContent').classList.add('with-sidebar');
        } else if (AppState.currentInterface === 'admin') {
            document.getElementById('adminSidebar').classList.add('show');
            document.getElementById('adminMainContent').classList.add('with-sidebar');
        }
    }
}

// Mostrar notificación
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <strong><i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}-circle me-2"></i></strong>
        ${message}
    `;

    document.body.appendChild(notification);

    // Mostrar notificación
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Cargar interfaz específica
function loadInterface(interfaceType) {
    const container = document.getElementById(`${interfaceType}-interface-container`);

    fetch(`components/${interfaceType}-interface.html`)
        .then(response => response.text())
        .then(html => {
            container.innerHTML = html;
            initializeInterface(interfaceType);
        })
        .catch(error => console.error(`Error cargando interfaz ${interfaceType}:`, error));
}

// Inicializar interfaz específica
function initializeInterface(interfaceType) {
    switch (interfaceType) {
        case 'client':
            initializeClientInterface();
            break;
        case 'admin':
            initializeAdminInterface();
            break;
        case 'guest':
            initializeGuestInterface();
            break;
    }
}

// Cambiar a una interfaz específica
function switchToInterface(interfaceType) {
    // Ocultar todas las interfaces
    document.querySelectorAll('.app-interface').forEach(interface => {
        interface.classList.remove('active');
    });

    // Ocultar pantalla de bienvenida
    document.getElementById('welcomeScreen').classList.add('hidden');

    // Actualizar estado
    AppState.currentInterface = interfaceType;

    // Cargar y mostrar la interfaz
    setTimeout(() => {
        loadInterface(interfaceType);
        document.getElementById(`${interfaceType}-interface-container`).classList.add('active');
    }, 1000);
}

// Volver a la pantalla de bienvenida
function returnToWelcome() {
    // Ocultar todas las interfaces
    document.querySelectorAll('.app-interface').forEach(interface => {
        interface.classList.remove('active');
    });

    // Ocultar sidebars
    const clientSidebar = document.getElementById('clientSidebar');
    const adminSidebar = document.getElementById('adminSidebar');
    const clientMainContent = document.getElementById('clientMainContent');
    const adminMainContent = document.getElementById('adminMainContent');

    if (clientSidebar) clientSidebar.classList.remove('show');
    if (adminSidebar) adminSidebar.classList.remove('show');
    if (clientMainContent) clientMainContent.classList.remove('with-sidebar');
    if (adminMainContent) adminMainContent.classList.remove('with-sidebar');

    // Mostrar pantalla de bienvenida
    setTimeout(() => {
        document.getElementById('welcomeScreen').classList.remove('hidden');
        AppState.currentInterface = null;
        AppState.currentRole = null;
    }, 500);
}