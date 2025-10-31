// Botón de cambio de tema
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Verificar tema guardado
const temaGuardado = localStorage.getItem('tema');
if (temaGuardado === 'oscuro') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '🌙 Modo Noche';
}

// Evento de clic para alternar modo
toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    const esOscuro = body.classList.contains('dark-mode');
    toggleBtn.textContent = esOscuro ? '🌙 Modo Noche' : '🌞 Modo Día';
    
    // Guardar preferencia
    localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro');
});
