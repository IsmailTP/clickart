// --- Product Data ---
const products = [
    { id: 1, title: "Pro Noise-Cancelling Headphones", author: "SonicTech", price: 299.99, image: "assets/images/product1.png", ethPrice: "4.8" },
    { id: 2, title: "Ultra-Slim 14\" Laptop", author: "ComputeX", price: 1299.99, image: "assets/images/product2.png", ethPrice: "4.9" },
    { id: 3, title: "SmartWatch Series X", author: "AuraWear", price: 199.99, image: "assets/images/product3.png", ethPrice: "4.7" },
    { id: 4, title: "Premium Running Sneakers", author: "Velocity", price: 129.99, image: "assets/images/product4.png", ethPrice: "4.6" }
];

// --- State ---
let cart = [];

// --- Init ---
function init() {
    renderProducts();
    setupEventListeners();
    checkTheme();
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-img">
                <img src="${p.image}" alt="${p.title}">
                <div class="add-to-cart-overlay">
                    <button class="add-btn" data-id="${p.id}">Add to Cart</button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${p.title}</h3>
                <p class="product-author">${p.author}</p>
                <div class="product-price-row">
                    <span class="product-price">$${p.price}</span>
                    <span class="eth-price"><i class="ri-star-fill"></i> ${p.ethPrice}</span>
                </div>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', e => addToCart(parseInt(e.target.dataset.id)));
    });
}

function addToCart(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    if (!cart.find(x => x.id === id)) cart.push(p);
    updateCartUI();
    document.getElementById('cart-badge').style.transform = 'scale(1.5)';
    setTimeout(() => document.getElementById('cart-badge').style.transform = 'scale(1)', 200);
}

function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-badge').textContent = cart.length;
    const container = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart-msg">Your collection is empty.</div>';
        document.getElementById('cart-total-price').textContent = '$0.00';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <button class="remove-item" data-id="${item.id}"><i class="ri-delete-bin-line"></i></button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cart-total-price').textContent = `$${total.toFixed(2)}`;

    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', e => removeFromCart(parseInt(e.target.closest('.remove-item').dataset.id)));
    });
}

function openCart() {
    document.getElementById('cart-sidebar').classList.add('active');
    document.getElementById('cart-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('cart-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

function checkTheme() {
    if (localStorage.getItem('clickart-theme') === 'light') {
        document.body.setAttribute('data-theme', 'light');
        document.getElementById('theme-toggle').innerHTML = '<i class="ri-sun-line"></i>';
    }
}

function toggleTheme() {
    if (document.body.hasAttribute('data-theme')) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('clickart-theme', 'dark');
        document.getElementById('theme-toggle').innerHTML = '<i class="ri-moon-line"></i>';
    } else {
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('clickart-theme', 'light');
        document.getElementById('theme-toggle').innerHTML = '<i class="ri-sun-line"></i>';
    }
}

function setupEventListeners() {
    document.getElementById('cart-btn').addEventListener('click', openCart);
    document.getElementById('close-cart').addEventListener('click', closeCart);
    document.getElementById('cart-overlay').addEventListener('click', closeCart);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });
}

document.addEventListener('DOMContentLoaded', init);
