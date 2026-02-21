import { initAuth } from './modules/auth.js';
import { initProducts } from './modules/products.js';
import { initCart } from './modules/cart.js';
import { initUI } from './modules/ui.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Initialize Modules
    const ui = initUI();
    const auth = initAuth(ui);
    const cart = initCart(ui);
    const products = initProducts(ui, cart);

    // Event Delegation
    document.addEventListener('click', (e) => {
        // Add to Cart
        if (e.target.closest('.add-to-cart-btn')) {
            const btn = e.target.closest('.add-to-cart-btn');
            const productId = btn.dataset.id;
            const product = products.getProductById(productId);
            if (product) {
                cart.addItem(product);

                // Button feedback animation
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '<i data-lucide="check"></i> Added!';
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary', 'btn-added');
                btn.disabled = true;
                if (window.lucide) window.lucide.createIcons();

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.classList.remove('btn-primary', 'btn-added');
                    btn.classList.add('btn-outline');
                    btn.disabled = false;
                    if (window.lucide) window.lucide.createIcons();
                }, 1200);

                // Pulse cart badge
                const badge = document.getElementById('cart-count');
                if (badge) {
                    badge.classList.remove('badge-pulse');
                    void badge.offsetWidth; // trigger reflow
                    badge.classList.add('badge-pulse');
                }
            }
        }

        // Logout
        if (e.target.closest('#logout-btn')) {
            auth.logout();
        }

        // Cart Actions
        if (e.target.closest('.remove-item')) {
            const id = e.target.closest('.remove-item').dataset.id;
            cart.removeItem(id);
            renderCurrentView();
        }

        // Clear entire cart
        if (e.target.closest('#clear-cart-btn')) {
            cart.clear();
            ui.showToast('Cart cleared');
            renderCurrentView();
        }
    });

    // Handle Quantity Changes
    document.addEventListener('change', (e) => {
        if (e.target.matches('.cart-qty-input')) {
            const id = e.target.dataset.id;
            const qty = parseInt(e.target.value);
            if (qty > 0) {
                cart.updateQuantity(id, qty);
                renderCurrentView();
            }
        }
    });

    document.addEventListener('submit', (e) => {
        e.preventDefault();

        if (e.target.id === 'login-form') {
            const email = e.target.querySelector('input[type="email"]').value;
            const password = e.target.querySelector('input[type="password"]').value;
            const result = auth.login(email, password);
            if (result.success) {
                window.location.hash = '#home';
            } else {
                alert(result.message);
            }
        }

        if (e.target.id === 'register-form') {
            const name = e.target.querySelectorAll('input')[0].value;
            const email = e.target.querySelectorAll('input')[1].value;
            const password = e.target.querySelectorAll('input')[2].value;
            const result = auth.register(name, email, password);
            if (result.success) {
                window.location.hash = '#home';
            } else {
                alert(result.message);
            }
        }

        if (e.target.id === 'checkout-form') {
            window.location.hash = '#checkout';
        }

        if (e.target.id === 'final-checkout-form') {
            const region = document.getElementById('region-select').value;
            const pickup = document.getElementById('pickup-select').value;

            ui.showToast(`Order confirmed! Pickup at: ${pickup}, ${region}`);
            cart.clear();
            window.location.hash = '#home';
        }

        if (e.target.id === 'farmer-application-form') {
            const formData = new FormData(e.target);
            const farmName = formData.get('farmName');
            ui.showToast(`Application received for ${farmName}! We'll be in touch.`);
            e.target.reset();
        }
    });

    // Handle Tier Selection
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('join-tier-btn')) {
            const tier = e.target.dataset.tier;
            const form = document.querySelector('#farmer-application-form');
            const select = document.querySelector('#plan-select');

            if (form && select) {
                select.value = tier;
                form.scrollIntoView({ behavior: 'smooth' });
                // Optional: Flash the select box to draw attention
                select.style.borderColor = 'var(--color-primary)';
                setTimeout(() => {
                    select.style.borderColor = 'var(--color-border)';
                }, 1000);
            }
        }
    });

    // Router
    function renderCurrentView() {
        const hash = window.location.hash || '#home';

        switch (hash) {
            case '#shop':
                ui.renderShop(products.getProducts());
                break;
            case '#cart':
                ui.renderCart(cart.getItems(), cart.getTotal());
                break;
            case '#login':
                ui.renderLogin();
                break;
            case '#register':
                ui.renderRegister();
                break;
            case '#reviews':
                ui.renderReviews();
                break;
            case '#farmers':
                ui.renderFarmerProgram();
                break;
            case '#checkout':
                ui.renderCheckout(cart.getTotal());
                break;
            case '#home':
            default:
                ui.renderHome();
                break;
        }

        // Re-initialize icons after render
        if (window.lucide) window.lucide.createIcons();
    }

    window.addEventListener('hashchange', () => {
        renderCurrentView();
        window.scrollTo(0, 0);
    });

    // Initial render
    renderCurrentView();

    console.log('CROP CONNECT App Initialized');
});
