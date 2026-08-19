// ==========================================
// DATOS DE PRODUCTOS (mock)
// ==========================================
const productos = [
    {
        id: 1, nombre: 'Concha Vainilla',
        categoria: 'Pan Dulce',
        precio: 15, descripcion: 'Cubierta crujiente de vainilla',
        imagen: 'images/productos/concha_vainilla.jpg'
    },

    {
        id: 2, nombre: 'Concha Chocolate',
        categoria: 'Pan Dulce',
        precio: 15, descripcion: 'Cubierta crujiente de chocolate',
        imagen: 'images/productos/concha_chocolate.jpeg'
    },

    {
        id: 3, nombre: 'Bolillo', categoria: 'Pan Salado',
        precio: 8,
        descripcion: 'Pan tradicional para tortas',
        imagen: 'images/productos/bolillo.jpg',
    },

    {
        id: 4, nombre: 'Telera',
        categoria: 'Pan Salado',
        precio: 10,
        descripcion: 'Pan grande para tortas',
        imagen: 'images/productos/telera.jpg',
    },

    { 
        id: 5, nombre: 'Pastel Chocolate', 
        categoria: 'Pasteles', 
        precio: 350, descripcion: 'Tres capas con frosting', 
        imagen: 'images/productos/pastel_chocolate.jpg'
    },

    { 
        id: 6, nombre: 'Galleta Chispas', 
        categoria: 'Repostería', 
        precio: 8, 
        descripcion: 'Crujiente con chispas', 
        imagen: 'images/productos/galletas_cchocolate.jpeg',
    },

    { 
        id: 7, nombre: 'Pan Integral', 
        categoria: 'Pan Integral', 
        precio: 11, descripcion: 'Con semillas de trgo', 
        imagen: 'images/productos/integral_trigo.jpeg',
    },

    { 
        id: 8, nombre: 'Oreja', 
        categoria: 'Pan Dulce', 
        precio: 12, descripcion: 'Con azúcar glass', 
        imagen: 'images/productos/oreja.jpg'
    },
];

// ==========================================
// DESTACADOS EN INDEX
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('destacadosContainer');
    if (!container) return;

    const destacados = productos.slice(0, 4);

    container.innerHTML = destacados.map(p => `
        <div class="destacado-card">
            <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" />
            <div class="info">
                <h3>${p.nombre}</h3>
                <span class="categoria">${p.categoria}</span>
                <p class="precio">${p.precio.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
});

// ==========================================
// PRODUCTOS EN PRODUCTOS.HTML
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('productosGrid');
    if (!grid) return;

    grid.innerHTML = productos.map(p => `
        <div class="producto-card">
            <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" />
            <div class="info">
                <h3>${p.nombre}</h3>
                <p class="desc">${p.descripcion}</p>
                <span class="categoria">${p.categoria}</span>
                <p class="precio">${p.precio.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
});

// ==========================================
// HAMBURGUESA (menú mobile)
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
    }
});