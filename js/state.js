// Shopping Cart Functionality
class ShoppingCart {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.init();
    }

    init() {
        // Add cart icon to the page
        this.createCartIcon();
        
        // Add event listeners to all "Add to Cart" buttons
        document.querySelectorAll('.btn-primary').forEach(button => {
            button.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                if (productCard) {
                    this.addToCart(productCard);
                }
            });
        });
    }

    createCartIcon() {
        const cartIcon = document.createElement('div');
        cartIcon.className = 'cart-icon';
        cartIcon.innerHTML = `
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-count">${this.cart.length}</span>
        `;
        document.body.appendChild(cartIcon);

        // Add click event to show cart
        cartIcon.addEventListener('click', () => this.showCart());
    }

    addToCart(productCard) {
        const product = {
            id: Date.now(), // Unique ID for the product
            name: productCard.querySelector('h5').textContent,
            price: productCard.querySelector('.price').textContent,
            image: productCard.querySelector('img').src,
            quantity: 1
        };

        // Check if product already exists in cart
        const existingProduct = this.cart.find(item => item.name === product.name);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            this.cart.push(product);
        }

        // Update cart in localStorage
        this.updateCart();
        
        // Show success message
        this.showNotification('Product added to cart!');
    }

    updateCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        document.querySelector('.cart-count').textContent = this.cart.length;
    }

    showCart() {
        // Create cart modal
        const modal = document.createElement('div');
        modal.className = 'cart-modal';
        modal.innerHTML = `
            <div class="cart-content">
                <h2>Your Cart</h2>
                <div class="cart-items">
                    ${this.cart.map(item => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="item-details">
                                <h3>${item.name}</h3>
                                <p>${item.price}</p>
                                <div class="quantity-controls">
                                    <button class="quantity-btn minus">-</button>
                                    <span>${item.quantity}</span>
                                    <button class="quantity-btn plus">+</button>
                                </div>
                            </div>
                            <button class="remove-btn">×</button>
                        </div>
                    `).join('')}
                </div>
                <div class="cart-total">
                    <h3>Total: ₹${this.calculateTotal()}</h3>
                </div>
                <div class="cart-actions">
                    <button class="btn-secondary" id="closeCart">Continue Shopping</button>
                    <button class="btn-primary" id="checkout">Proceed to Checkout</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Add event listeners
        modal.querySelector('#closeCart').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#checkout').addEventListener('click', () => {
            this.checkout();
        });

        // Add quantity control listeners
        modal.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const item = e.target.closest('.cart-item');
                const itemName = item.querySelector('h3').textContent;
                const product = this.cart.find(p => p.name === itemName);
                
                if (e.target.classList.contains('plus')) {
                    product.quantity += 1;
                } else if (e.target.classList.contains('minus')) {
                    product.quantity = Math.max(1, product.quantity - 1);
                }
                
                this.updateCart();
                this.showCart(); // Refresh cart view
            });
        });

        // Add remove button listeners
        modal.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const item = e.target.closest('.cart-item');
                const itemName = item.querySelector('h3').textContent;
                this.cart = this.cart.filter(p => p.name !== itemName);
                this.updateCart();
                this.showCart(); // Refresh cart view
            });
        });
    }

    calculateTotal() {
        return this.cart.reduce((total, item) => {
            const price = parseInt(item.price.replace('₹', '').replace(',', ''));
            return total + (price * item.quantity);
        }, 0).toLocaleString('en-IN');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Your cart is empty!');
            return;
        }

        // Here you would typically redirect to a checkout page
        // For now, we'll just show a success message
        this.showNotification('Thank you for your purchase!');
        this.cart = [];
        this.updateCart();
        document.querySelector('.cart-modal').remove();
    }
}

// Initialize shopping cart when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ShoppingCart();
}); 