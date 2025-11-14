// Cart functionality
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
        this.bindEvents();
    }

    bindEvents() {
        // Bind add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart')) {
                const button = e.target.closest('.add-to-cart');
                const productCard = button.closest('.product-card');
                
                if (productCard) {
                    const product = {
                        id: productCard.dataset.productId || Math.random().toString(36).substr(2, 9),
                        title: productCard.querySelector('.product-title').textContent,
                        price: productCard.querySelector('.product-price').textContent,
                        image: productCard.querySelector('.product-image img').src,
                        quantity: 1
                    };
                    
                    this.addItem(product);
                }
            }
        });

        // Bind cart page events if on cart page
        if (document.querySelector('.cart-items')) {
            this.bindCartPageEvents();
        }
    }

    bindCartPageEvents() {
        const cartItems = document.querySelector('.cart-items');
        
        cartItems.addEventListener('click', (e) => {
            const cartItem = e.target.closest('.cart-item');
            if (!cartItem) return;

            const itemId = cartItem.dataset.id;

            if (e.target.closest('.quantity-btn.decrease')) {
                const item = this.items.find(item => item.id === itemId);
                if (item) {
                    this.updateQuantity(itemId, item.quantity - 1);
                    this.renderCart();
                }
            }

            if (e.target.closest('.quantity-btn.increase')) {
                const item = this.items.find(item => item.id === itemId);
                if (item) {
                    this.updateQuantity(itemId, item.quantity + 1);
                    this.renderCart();
                }
            }

            if (e.target.closest('.remove-item')) {
                this.removeItem(itemId);
                this.renderCart();
            }
        });
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push(product);
        }
        
        this.saveCart();
        this.updateCartCount();
        this.showNotification('Product added to cart!');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.showNotification('Product removed from cart!');
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeItem(productId);
            }
        }
        this.saveCart();
        this.updateCartCount();
    }

    getTotal() {
        return this.items.reduce((total, item) => {
            const price = parseFloat(item.price.replace('₹', '').replace(',', ''));
            return total + (price * item.quantity);
        }, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            backgroundColor: '#E67E22',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '4px',
            zIndex: '1000',
            animation: 'slideIn 0.3s ease-out'
        });
        
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    renderCart() {
        const cartItemsContainer = document.querySelector('.cart-items');
        const cartSubtotal = document.querySelector('.cart-subtotal');
        const cartTotal = document.querySelector('.cart-total');

        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-cart"></i>
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added any items to your cart yet.</p>
                    <a href="index.html" class="continue-shopping">Start Shopping</a>
                </div>
            `;
            if (cartSubtotal) cartSubtotal.textContent = '₹0';
            if (cartTotal) cartTotal.textContent = '₹0';
            return;
        }

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <div class="cart-item-price">${item.price}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn increase">+</button>
                    </div>
                </div>
                <button class="remove-item" title="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const total = this.getTotal();
        if (cartSubtotal) cartSubtotal.textContent = `₹${total.toLocaleString()}`;
        if (cartTotal) cartTotal.textContent = `₹${total.toLocaleString()}`;
    }
}

// Initialize cart
const cart = new Cart();

// Add styles for cart notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style); 