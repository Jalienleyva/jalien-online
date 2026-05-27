// ============================================
//   JALLIEN - Lógica Principal de la App
// ============================================

// --- Configuración de Datos de Productos ---
const products = [
    { id: 1,  type: 'Camiseta',  name: "Fav Character", price: 270, img: "https://lh3.googleusercontent.com/u/0/d/17xb5pjgqglONdPCUhXZNqwvS6S9vuse7" },
    { id: 2,  type: 'Camiseta',  name: "Fav Character", price: 280, img: "https://lh3.googleusercontent.com/u/0/d/1DJ-EGDawrKdO6ljr9fHouVgVgTCVlGxg" },
    { id: 3,  type: 'Camiseta',  name: "Fav Character", price: 290, img: "https://lh3.googleusercontent.com/u/0/d/13JvZNHfNo0Sf43cKIlogfglE6THhjDHU" },
    { id: 4,  type: 'Camiseta',  name: "Portrait",      price: 270, img: "https://lh3.googleusercontent.com/u/0/d/1dvWaEQQasL2m_mpPClVmEKd2PG5WI7rg" },
    { id: 5,  type: 'Camiseta',  name: "Portrait",      price: 285, img: "https://lh3.googleusercontent.com/u/0/d/1X1SWU3vERZeC_eDYVA9BISnfio0HS0pZ" },
    { id: 6,  type: 'Sudadera',  name: "Pet Portrait",  price: 300, img: "https://lh3.googleusercontent.com/u/0/d/1QH1TqwNMf7aEW19YI8u-l5dhhMvNe-tB" },
    { id: 7,  type: 'Sudadera',  name: "Pet Portrait",  price: 300, img: "https://lh3.googleusercontent.com/u/0/d/1q1kvZgKM4HD1ZmSR5wfxLBVGTvGKPfJl" },
    { id: 8,  type: 'Camiseta',  name: "Cute Design",   price: 275, img: "https://lh3.googleusercontent.com/u/0/d/1lYaLkAkIPVc0Rsrfm9rBlfvZccxQllu2" },
    { id: 9,  type: 'Camiseta',  name: "Cool Design",   price: 275, img: "https://lh3.googleusercontent.com/u/0/d/1Hre2u1ADK3vN90FKWEGdq5i2XjCcyIWD" },
    { id: 10, type: 'Tennis',    name: "Logo",           price: 295, img: "https://lh3.googleusercontent.com/u/0/d/17e4vsjj8PIqnyhyUTVzPT_q258dBDPPN" }
];

// --- Estado Global del Carrito ---
let cart = [];

// ============================================
//   INICIALIZACIÓN
// ============================================

/**
 * Genera estrellas aleatorias en el fondo.
 */
function initStars() {
    const field = document.getElementById('starfield');
    if (!field) return;
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2;
        star.style.width  = size + 'px';
        star.style.height = size + 'px';
        star.style.top    = Math.random() * 100 + '%';
        star.style.left   = Math.random() * 100 + '%';
        star.style.opacity = Math.random();
        field.appendChild(star);
    }
}

// ============================================
//   RENDERIZADO DE PRODUCTOS
// ============================================

/**
 * Renderiza la cuadrícula de productos dinámicamente.
 */
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map(p => `
        <div class="glass-card flex flex-col group overflow-hidden">
            <div class="h-80 overflow-hidden bg-white/5 relative">
                <img
                    src="${p.img}"
                    alt="${p.name}"
                    class="product-img group-hover:scale-110"
                    onerror="handleImageError(this)"
                >
                <div class="absolute top-4 right-4 bg-black/80 px-3 py-1 text-[10px] font-bold border border-white/20">
                    $${p.price} MXN
                </div>
            </div>
            <div class="p-8">
                <p class="text-[9px] text-gray-500 uppercase tracking-widest mb-1">${p.type}</p>
                <h4 class="text-lg font-bold uppercase tracking-tight mb-6">${p.name}</h4>

                <div class="grid grid-cols-2 gap-4 mb-6">
                    <select id="size-${p.id}" class="bg-black border border-white/10 p-2 text-[10px] uppercase tracking-widest focus:border-white outline-none cursor-pointer">
                        <option value="CH">CH</option>
                        <option value="M">M</option>
                        <option value="G">G</option>
                    </select>
                    <select id="color-${p.id}" class="bg-black border border-white/10 p-2 text-[10px] uppercase tracking-widest focus:border-white outline-none cursor-pointer">
                        <option value="Blanco">Blanco</option>
                        <option value="Negro">Negro</option>
                    </select>
                </div>

                <button
                    onclick="addToCart(${p.id}, event)"
                    class="w-full btn-outline py-4 text-[10px] font-bold uppercase tracking-widest"
                >
                    Añadir Orden
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * Maneja el error cuando una imagen de producto no carga.
 * @param {HTMLImageElement} img
 */
function handleImageError(img) {
    img.parentElement.innerHTML = '<div class="flex items-center justify-center h-full opacity-20 uppercase text-[10px]">Sin imagen disponible</div>';
}

// ============================================
//   LÓGICA DEL CARRITO
// ============================================

/**
 * Abre o cierra el carrito lateral.
 */
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (!sidebar || !overlay) return;

    const isHidden = sidebar.classList.contains('translate-x-full');

    if (isHidden) {
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.add('opacity-100'), 10);
    } else {
        sidebar.classList.add('translate-x-full');
        overlay.classList.remove('opacity-100');
        setTimeout(() => overlay.classList.add('hidden'), 300);
    }
}

/**
 * Agrega un producto al carrito.
 * @param {number} pid - ID del producto
 * @param {Event}  event - Evento click del botón
 */
function addToCart(pid, event) {
    const product = products.find(p => p.id === pid);
    const size  = document.getElementById(`size-${pid}`).value;
    const color = document.getElementById(`color-${pid}`).value;

    cart.push({ cartId: Date.now(), ...product, size, color });
    updateCartUI();

    // Animación de confirmación en el botón
    const btn = event.currentTarget;
    const originalText = btn.innerText;
    btn.innerText = "CONFIRMADO ✓";
    btn.style.background = "white";
    btn.style.color = "black";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "transparent";
        btn.style.color = "white";
    }, 1200);
}

/**
 * Elimina un ítem del carrito por su cartId.
 * @param {number} cid - cartId único del ítem
 */
function removeFromCart(cid) {
    cart = cart.filter(i => i.cartId !== cid);
    updateCartUI();
}

/**
 * Actualiza toda la interfaz del carrito (contador, lista, total).
 */
function updateCartUI() {
    const container  = document.getElementById('cart-items');
    const countLabel = document.getElementById('cart-count');
    const totalLabel = document.getElementById('cart-total');
    if (!container || !countLabel || !totalLabel) return;

    countLabel.innerText = cart.length;

    if (cart.length === 0) {
        container.innerHTML = `<div class="h-full flex flex-col items-center justify-center opacity-20 pt-20 uppercase tracking-widest text-xs">La bolsa está vacía</div>`;
        totalLabel.innerText = '$0 MXN';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="flex gap-4 border-b border-white/5 pb-4">
                <img
                    src="${item.img}"
                    class="w-16 h-16 object-cover border border-white/10"
                    onerror="this.src='https://via.placeholder.com/64'"
                >
                <div class="flex-grow">
                    <h4 class="font-bold uppercase text-[10px] tracking-widest">${item.name}</h4>
                    <p class="text-[9px] text-gray-500 uppercase mt-1">${item.size} / ${item.color}</p>
                    <p class="mt-1 font-bold text-xs">$${item.price} MXN</p>
                </div>
                <button
                    onclick="removeFromCart(${item.cartId})"
                    class="text-gray-600 hover:text-white transition"
                    aria-label="Eliminar producto"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                    </svg>
                </button>
            </div>
        `;
    }).join('');

    totalLabel.innerText = `$${total} MXN`;
}

// ============================================
//   FORMULARIO DE CONTACTO
// ============================================

/**
 * Maneja el envío del formulario de contacto.
 * Guarda el mensaje en Firebase si está configurado.
 * @param {Event} e
 */
function handleSubmit(e) {
    e.preventDefault();

    const nombre  = e.target.querySelector('input[type="text"]').value;
    const email   = e.target.querySelector('input[type="email"]').value;
    const mensaje = e.target.querySelector('textarea').value;

    // Intenta guardar en Firebase (definido en firebase.js)
    if (typeof saveContactMessage === 'function') {
        saveContactMessage({ nombre, email, mensaje, fecha: new Date().toISOString() });
    }

    document.getElementById('contact-success').classList.remove('hidden');
    e.target.reset();
    setTimeout(() => {
        document.getElementById('contact-success').classList.add('hidden');
    }, 5000);
}

// ============================================
//   CHECKOUT
// ============================================

/**
 * Inicia el proceso de pago mostrando una confirmación visual.
 */
function checkout() {
    if (cart.length === 0) return;

    const total = cart.reduce((acc, curr) => acc + curr.price, 0);

    const toast = document.createElement('div');
    toast.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-white text-black px-8 py-4 z-50 uppercase tracking-widest font-bold text-xs shadow-2xl";
    toast.innerText = `Redirigiendo a pago seguro: $${total} MXN`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ============================================
//   PUNTO DE ENTRADA
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initStars();
    renderProducts();
    updateCartUI();
});
