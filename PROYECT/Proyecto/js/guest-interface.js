// Funcionalidad específica de la interfaz de invitado
function initializeGuestInterface() {
    setupGuestEventListeners();
    showNotification('Modo invitado activado - Funciones básicas disponibles', 'info');
}

// Configurar event listeners de la interfaz de invitado
function setupGuestEventListeners() {
    // Botón de volver
    const returnButton = document.getElementById('returnToWelcomeFromGuest');
    if (returnButton) {
        returnButton.addEventListener('click', returnToWelcome);
    }

    // Botón de explorar destinos
    const exploreButton = document.querySelector('#guestInterface .btn-light');
    if (exploreButton) {
        exploreButton.addEventListener('click', handleExploreDestinations);
    }
}

// Manejar exploración de destinos
function handleExploreDestinations() {
    showNotification('Explorando destinos disponibles...', 'info');

    // Aquí iría la lógica para cargar y mostrar destinos
    // Por ahora solo mostramos la notificación
}