async function addToCart(item) {
    try {
        const response = await fetch('/cart/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        });
        const data = await response.json();
        console.log("Updated cart:", data.cart);
        renderCart(data.cart); 
    } catch (error) {
        console.error("Error adding to cart:", error);
    }
}

async function loadCart() {
    try {
        const response = await fetch('/cart');
        const cart = await response.json();
        renderCart(cart);
    } catch (error) {
        console.error("Error loading cart:", error);
    }
}

async function clearCart() {
    try {
        const response = await fetch('/cart/clear', { method: 'POST' });
        const data = await response.json();
        console.log(data.message);
        renderCart([]);
    } catch (error) {
        console.error("Error clearing cart:", error);
    }
}

function renderCart(cart) {
    const cartContainer = document.getElementById('cart-items');
    if (!cart || cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>$${item.price.toFixed(2)}</span>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    const clearBtn = document.getElementById('clear-cart-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearCart);
    }
});