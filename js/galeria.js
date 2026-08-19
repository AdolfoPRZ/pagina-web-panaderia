// ==========================================
// GALERÍA DINÁMICA (scroll horizontal)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('galeriaTrack');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');

    if (!track || !btnPrev || !btnNext) return;

    // Imágenes de la galería (puedes ampliar esta lista)
    const imagenes = [
        'images/productos/concha_vainilla.jpg',
        'images/productos/concha_chocolate.jpeg',
        'images/productos/bolillo.jpg',
        'images/productos/telera.jpg',
        'images/productos/pastel_chocolate.jpg',
        'images/productos/galletas_cchocolate.jpeg',
        'images/productos/integral_trigo.jpeg',
        'images/productos/oreja.jpg',
    ];

    // Renderizar imágenes
    track.innerHTML = imagenes.map(url => 
        `<img src="${url}" alt="Pan recién horneado" loading="lazy" />`
    ).join('');

    let currentIndex = 0;
    const totalItems = imagenes.length;
    const visibleItems = window.innerWidth >= 768 ? 4 : 2;

    function updateGaleria() {
        const maxIndex = Math.max(0, totalItems - visibleItems);
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        const offset = currentIndex * (280 + 16); // ancho + gap
        track.style.transform = `translateX(-${offset}px)`;
    }

    btnNext.addEventListener('click', function() {
        const maxIndex = Math.max(0, totalItems - visibleItems);
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateGaleria();
        }
    });

    btnPrev.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateGaleria();
        }
    });

    // Actualizar al redimensionar
    window.addEventListener('resize', function() {
        const newVisible = window.innerWidth >= 768 ? 4 : 2;
        if (newVisible !== visibleItems) {
            currentIndex = 0;
            updateGaleria();
        }
    });

    // Inicializar
    updateGaleria();
});