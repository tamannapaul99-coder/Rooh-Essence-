// Product Data
const products = [
    {
        id: 1,
        name: "Fresh Breeze",
        category: "Fresh & Citrus",
        price: 85.00,
        image: "assets/images/fresh-breeze.jpg",
        description: "A revitalizing blend of citrus and sea salt, reflecting the clarity of a morning breeze.",
        notes: { top: "Lemon, Bergamot", middle: "Sea Salt, Neroli", base: "Amber, Musk" },
        sizes: ["30ml", "50ml", "100ml"]
    },
    {
        id: 2,
        name: "Floral Bloom",
        category: "Floral Perfumes",
        price: 120.00,
        image: "assets/images/floral-bloom.jpg",
        description: "An enchanting bouquet of pink roses and jasmine, capturing the essence of eternal spring.",
        notes: { top: "Peony, Rose", middle: "Jasmine, Magnolia", base: "Vanilla, Sandalwood" },
        sizes: ["30ml", "50ml", "100ml"]
    },
    {
        id: 3,
        name: "Luxury Rose",
        category: "Luxury Signature Collection",
        price: 250.00,
        image: "assets/images/luxury-rose.jpg",
        description: "The crown jewel of our collection. Deep, velvety rose notes intertwined with gold-infused musk.",
        notes: { top: "Saffron, Damask Rose", middle: "Agarwood, Patchouli", base: "Leather, White Musk" },
        sizes: ["50ml", "100ml"]
    },
    {
        id: 4,
        name: "Glass Rose",
        category: "Floral Perfumes",
        price: 95.00,
        image: "assets/images/glass-rose.jpg",
        description: "Fragile yet powerful. A crystalline rose scent that lingers like a sweet memory.",
        notes: { top: "Pink Pepper, Raspberry", middle: "Turkish Rose", base: "Papyrus, White Amber" },
        sizes: ["30ml", "50ml", "100ml"]
    },
    {
        id: 5,
        name: "Soft Petal",
        category: "Floral Perfumes",
        price: 75.00,
        image: "assets/images/soft-petal.jpg",
        description: "A gentle whisper of lily of the valley and soft gardenia for the dreamer's soul.",
        notes: { top: "Green Leaves", middle: "Lily of the Valley, Gardenia", base: "Soft Musk" },
        sizes: ["30ml", "50ml", "100ml"]
    },
    {
        id: 6,
        name: "Vanilla Sky",
        category: "Fruity Fragrances",
        price: 110.00,
        image: "assets/images/vanilla-sky.jpg",
        description: "Warm vanilla and juicy pear create a comforting, sun-kissed aura.",
        notes: { top: "Pear, Honey", middle: "Vanilla Orchid", base: "Tonka Bean, Caramel" },
        sizes: ["30ml", "50ml", "100ml"]
    },
    {
        id: 7,
        name: "Signature Soul",
        category: "Luxury Signature Collection",
        price: 280.00,
        image: "assets/images/signature-soul.jpg",
        description: "An evocative fragrance that connects with your inner essence. Mysterious and profound.",
        notes: { top: "Incense, Black Pepper", middle: "Iris, Myrrh", base: "Oud, Sandalwood" },
        sizes: ["100ml"]
    },
    {
        id: 8,
        name: "Genie Mist",
        category: "Floral Perfumes",
        price: 88.00,
        image: "assets/images/genie-mist.jpg",
        description: "A magical blend of exotic blooms and a hint of spice to awaken the senses.",
        notes: { top: "Mandarin, Cardamom", middle: "Orchid, Tuberose", base: "Cedarwood" },
        sizes: ["30ml", "50ml", "100ml"]
    },
    {
        id: 9,
        name: "Woody Essence",
        category: "Woody & Musky Scents",
        price: 135.00,
        image: "assets/images/woody-essence.jpg",
        description: "Earthy notes of cedar and sandalwood grounded by a deep, sensual musk.",
        notes: { top: "Pine, Juniper", middle: "Cedar, Patchouli", base: "Vetiver, Oakmoss" },
        sizes: ["50ml", "100ml"]
    }
];

// Cart and Wishlist State
let cart = JSON.parse(localStorage.getItem('rooh_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('rooh_wishlist')) || [];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateWishlistCount();
    
    if (document.getElementById('product-grid')) {
        renderProducts(products);
    }

    if (document.getElementById('cart-items')) {
        renderCart();
    }

    // Category Filtering
    const categoryChips = document.querySelectorAll('.category-chip');
    categoryChips.forEach(chip => {
        chip.addEventListener('click', () => {
            categoryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const category = chip.dataset.category;
            const filtered = category === 'All' ? products : products.filter(p => p.category === category);
            renderProducts(filtered);
        });
    });

    // Search Functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = products.filter(p => p.name.toLowerCase().includes(term));
            renderProducts(filtered);
        });
    }
});

// Render Functions
function renderProducts(productsToRender) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card fade-in">
            <div class="product-img" onclick="goToProductDetail(${product.id})">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <button class="btn btn-outline" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="wishlist-btn ${wishlist.includes(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                        <i class="fa${wishlist.includes(product.id) ? 's' : 'r'} fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('rooh_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const counts = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    counts.forEach(c => c.textContent = totalItems);
}

// Wishlist Logic
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    saveWishlist();
    updateWishlistCount();
    if (document.getElementById('product-grid')) {
        // Find the current category and re-render
        const activeChip = document.querySelector('.category-chip.active');
        const category = activeChip ? activeChip.dataset.category : 'All';
        const filtered = category === 'All' ? products : products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

function saveWishlist() {
    localStorage.setItem('rooh_wishlist', JSON.stringify(wishlist));
}

function updateWishlistCount() {
    const counts = document.querySelectorAll('.wishlist-count');
    counts.forEach(c => c.textContent = wishlist.length);
}

// Navigation
function goToProductDetail(productId) {
    localStorage.setItem('selected_product_id', productId);
    window.location.href = 'product-detail.html';
}

// Cart Page Rendering
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center">Your cart is empty.</p>';
        cartTotal.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <div class="item-qty">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <p class="item-subtotal">$${(item.price * item.quantity).toFixed(2)}</p>
            <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}
