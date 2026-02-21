export function initCart(ui) {
    const CART_KEY = 'fresh_harvest_cart';
    let items = JSON.parse(localStorage.getItem(CART_KEY)) || [];

    function save() {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
        ui.updateCartCount(items.reduce((sum, item) => sum + item.quantity, 0));
    }

    function addItem(product, quantity = 1) {
        const existing = items.find(i => i.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            items.push({ ...product, quantity });
        }
        save();
        ui.showToast(`Added ${product.name} to cart`);
    }

    function removeItem(productId) {
        items = items.filter(i => i.id !== productId);
        save();
    }

    function updateQuantity(productId, quantity) {
        const item = items.find(i => i.id === productId);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                removeItem(productId);
            } else {
                save();
            }
        }
    }

    function getItems() {
        return items;
    }

    function clear() {
        items = [];
        save();
    }

    function getTotal() {
        return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    // Initialize UI count
    ui.updateCartCount(items.reduce((sum, item) => sum + item.quantity, 0));

    return {
        addItem,
        removeItem,
        updateQuantity,
        getItems,
        clear,
        getTotal
    };
}
