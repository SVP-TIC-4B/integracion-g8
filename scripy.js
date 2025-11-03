// Espera a que todo el contenido HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Funcionalidad de la Carita Sonriente (Smiley) ---
    
    const smileyContainer = document.querySelector('.device-smiley');
    
    // Define el patrón de la carita como una matriz 5x5
    // 1 = LED encendido, 0 = LED apagado
    const smileyPattern = [
        [0, 1, 0, 1, 0],
        [0, 0, 0, 0, 0],
        [1, 0, 0, 0, 1],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 0, 0]
    ];

    // Crea la grilla de LEDs
    if (smileyContainer) {
        smileyPattern.forEach(row => {
            row.forEach(ledState => {
                const led = document.createElement('div');
                led.classList.add('led');
                if (ledState === 1) {
                    led.classList.add('on');
                }
                smileyContainer.appendChild(led);
            });
        });
    }

    // --- 2. Funcionalidad (placeholder) de los Botones ---

    const pruebaBtn = document.querySelector('.btn-primary');
    const instructivoBtn = document.querySelector('.btn-secondary');

    if (pruebaBtn) {
        pruebaBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que el enlace recargue la página
            alert('Botón "PRUÉBALO AHORA" clickeado. (Funcionalidad no implementada)');
        });
    }

    if (instructivoBtn) {
        instructivoBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que el enlace recargue la página
            alert('Botón "INSTRUCTIVO" clickeado. (Funcionalidad no implementada)');
        });
    }

});