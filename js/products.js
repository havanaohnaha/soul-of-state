// API Configuration
const API_URL = 'http://localhost:5000/api';

// Helper function to handle API requests (same as in auth.js)
async function apiRequest(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    // Add token if it exists
    const token = localStorage.getItem('token');
    if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    // Add data for POST/PUT requests
    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Something went wrong');
        }

        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Function to fetch and display products
async function loadProducts() {
    try {
        const products = await apiRequest('/products');
        const productsContainer = document.querySelector('.products-grid');
        
        if (!productsContainer) return;

        if (products.length === 0) {
            productsContainer.innerHTML = '<p class="no-products">No products available at the moment.</p>';
            return;
        }

        productsContainer.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image || 'images/placeholder.jpg'}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <p class="product-price">₹${product.price}</p>
                    <button onclick="addToCart('${product._id}')" class="btn-add-to-cart">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading products:', error);
        const productsContainer = document.querySelector('.products-grid');
        if (productsContainer) {
            productsContainer.innerHTML = '<p class="error-message">Failed to load products. Please try again later.</p>';
        }
    }
}

// Function to add product to cart
async function addToCart(productId) {
    try {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        if (!token) {
            window.location.href = 'login.html';
            return;
        }

        // Add to cart logic will be implemented when cart API is ready
        alert('Product added to cart!');
    } catch (error) {
        console.error('Error adding to cart:', error);
        alert('Failed to add product to cart. Please try again.');
    }
}

// Load products when page loads
document.addEventListener('DOMContentLoaded', loadProducts);

// Product data for Andhra Pradesh
const andhraPradeshProducts = {
    'kalamkari-painting': {
        title: "Kalamkari Painting",
        price: 3500,
        description: "Hand-painted textile art using natural dyes, featuring mythological scenes",
        artisan: {
            name: "Venkatesh",
            experience: "25 years",
            location: "Machilipatnam"
        },
        images: [
            "https://i.pinimg.com/736x/4a/1b/34/4a1b34277f57d76ad39319bfa0c2f33c.jpg",
            "https://i.pinimg.com/736x/4a/1b/34/4a1b34277f57d76ad39319bfa0c2f33c.jpg",
            "https://i.pinimg.com/736x/4a/1b/34/4a1b34277f57d76ad39319bfa0c2f33c.jpg",
            "https://i.pinimg.com/736x/4a/1b/34/4a1b34277f57d76ad39319bfa0c2f33c.jpg"
        ],
        historicalSignificance: {
            text: "Kalamkari is an ancient art form that originated in Andhra Pradesh over 3000 years ago. The name 'Kalamkari' comes from the Persian words 'kalam' (pen) and 'kari' (craftsmanship). This art form was traditionally used to create narrative scrolls and temple hangings, depicting stories from Hindu mythology. The process involves 23 steps, including treating the cloth, drawing outlines, and applying natural dyes made from plants and minerals. Each piece can take up to 20 days to complete, making it a true labor of love and dedication to traditional craftsmanship.",
            image: "https://i.pinimg.com/736x/4a/1b/34/4a1b34277f57d76ad39319bfa0c2f33c.jpg"
        }
    },
    'cherial-scroll-painting': {
        title: "Cherial Scroll Painting",
        price: 2800,
        description: "Narrative scroll painting depicting traditional folk tales",
        artisan: {
            name: "Rajesh",
            experience: "20 years",
            location: "Cherial"
        },
        images: [
            "https://i.pinimg.com/736x/b9/1e/a0/b91ea0821714c5d6f1209b7c972096d1.jpg",
            "https://i.pinimg.com/736x/b9/1e/a0/b91ea0821714c5d6f1209b7c972096d1.jpg",
            "https://i.pinimg.com/736x/b9/1e/a0/b91ea0821714c5d6f1209b7c972096d1.jpg",
            "https://i.pinimg.com/736x/b9/1e/a0/b91ea0821714c5d6f1209b7c972096d1.jpg"
        ],
        historicalSignificance: {
            text: "Cherial scroll paintings are a unique form of narrative art from Telangana, dating back to the 14th century. These paintings were traditionally used by storytellers to narrate epics and folk tales. The art form uses natural colors derived from minerals, vegetables, and other organic materials. Each scroll can be up to 30 feet long and takes several months to complete. The paintings are characterized by their vibrant colors and distinctive style, making them a treasured part of India's cultural heritage.",
            image: "https://i.pinimg.com/736x/b9/1e/a0/b91ea0821714c5d6f1209b7c972096d1.jpg"
        }
    },
    'nirmal-paintings': {
        title: "Nirmal Paintings",
        price: 4200,
        description: "Intricate paintings on wooden artifacts with natural colors",
        artisan: {
            name: "Lakshmi",
            experience: "15 years",
            location: "Nirmal"
        },
        images: [
            "https://i.pinimg.com/736x/ae/69/84/ae698425f1eea854f811ee245b71fe3e.jpg",
            "https://i.pinimg.com/736x/ae/69/84/ae698425f1eea854f811ee245b71fe3e.jpg",
            "https://i.pinimg.com/736x/ae/69/84/ae698425f1eea854f811ee245b71fe3e.jpg",
            "https://i.pinimg.com/736x/ae/69/84/ae698425f1eea854f811ee245b71fe3e.jpg"
        ],
        historicalSignificance: {
            text: "Nirmal paintings originated in the town of Nirmal in Telangana during the 14th century. The art form combines Persian and Indian styles, creating unique wooden artifacts decorated with intricate paintings. The process involves treating the wood with a special paste made from tamarind seeds and sawdust, followed by multiple layers of painting using natural colors. The art form gained royal patronage during the Nizam's rule and continues to be a symbol of the region's rich artistic heritage.",
            image: "https://i.pinimg.com/736x/ae/69/84/ae698425f1eea854f811ee245b71fe3e.jpg"
        }
    },
    'tanjore-painting': {
        title: "Tanjore Painting",
        price: 5500,
        description: "Richly colored painting with gold foil work and semi-precious stones",
        artisan: {
            name: "Ganesh",
            experience: "30 years",
            location: "Tirupati"
        },
        images: [
            "https://i.pinimg.com/736x/f8/e3/13/f8e313f0b06033aaf767f610eb4888eb.jpg",
            "https://i.pinimg.com/736x/f8/e3/13/f8e313f0b06033aaf767f610eb4888eb.jpg",
            "https://i.pinimg.com/736x/f8/e3/13/f8e313f0b06033aaf767f610eb4888eb.jpg",
            "https://i.pinimg.com/736x/f8/e3/13/f8e313f0b06033aaf767f610eb4888eb.jpg"
        ],
        historicalSignificance: {
            text: "Tanjore paintings originated in the 16th century during the reign of the Nayakas of Thanjavur. These paintings are known for their rich colors, gold foil work, and the use of semi-precious stones. The art form combines elements of Maratha, Deccani, and European styles, creating a unique visual language. Each painting is created on a wooden board covered with cloth and a paste made from limestone. The intricate process involves multiple layers of painting, gold foil application, and stone setting, making each piece a masterpiece of craftsmanship.",
            image: "https://i.pinimg.com/736x/f8/e3/13/f8e313f0b06033aaf767f610eb4888eb.jpg"
        }
    },
    'kondapalli-toys': {
        title: "Kondapalli Toys",
        price: 1800,
        description: "Hand-carved wooden toys with vibrant colors and intricate details",
        artisan: {
            name: "Krishna",
            experience: "18 years",
            location: "Kondapalli"
        },
        images: [
            "https://i.pinimg.com/736x/de/a5/59/dea5598be79edb25a616c4063d8805cf.jpg",
            "https://i.pinimg.com/736x/de/a5/59/dea5598be79edb25a616c4063d8805cf.jpg",
            "https://i.pinimg.com/736x/de/a5/59/dea5598be79edb25a616c4063d8805cf.jpg",
            "https://i.pinimg.com/736x/de/a5/59/dea5598be79edb25a616c4063d8805cf.jpg"
        ],
        historicalSignificance: {
            text: "Kondapalli toys are a 400-year-old tradition from the village of Kondapalli in Andhra Pradesh. These toys are made from softwood called 'Tella Poniki' and are known for their lightweight nature and vibrant colors. The art form was traditionally practiced by the 'Arya Kshatriyas' community and has been passed down through generations. Each toy is carved by hand, assembled using a special paste made from tamarind seeds, and painted with natural colors. The toys often depict scenes from mythology, rural life, and animals, making them both decorative and educational.",
            image: "https://i.pinimg.com/736x/de/a5/59/dea5598be79edb25a616c4063d8805cf.jpg"
        }
    },
    'mangalagiri-cotton-saree': {
        title: "Mangalagiri Cotton Saree",
        price: 2499,
        description: "Pure cotton saree with traditional Nizam border",
        artisan: {
            name: "Lakshmi",
            experience: "22 years",
            location: "Mangalagiri"
        },
        images: [
            "https://i.pinimg.com/736x/16/85/38/168538eaddfe0c0507a66004f0162197.jpg",
            "https://i.pinimg.com/736x/16/85/38/168538eaddfe0c0507a66004f0162197.jpg",
            "https://i.pinimg.com/736x/16/85/38/168538eaddfe0c0507a66004f0162197.jpg",
            "https://i.pinimg.com/736x/16/85/38/168538eaddfe0c0507a66004f0162197.jpg"
        ],
        historicalSignificance: {
            text: "Mangalagiri sarees are a traditional handloom product from the town of Mangalagiri in Andhra Pradesh. The art of weaving these sarees dates back to the 15th century when the weavers migrated from Gujarat. The sarees are known for their unique texture, durability, and the distinctive 'Nizam border'. The weaving process involves using pure cotton yarn and traditional pit looms. The sarees are characterized by their lightweight feel, crisp texture, and the absence of any designs in the body, making them perfect for daily wear and special occasions alike.",
            image: "https://i.pinimg.com/736x/16/85/38/168538eaddfe0c0507a66004f0162197.jpg"
        }
    },
    'uppada-silk-saree': {
        title: "Uppada Silk Saree",
        price: 4500,
        description: "Handwoven Uppada silk saree with intricate designs",
        artisan: {
            name: "Radha",
            experience: "28 years",
            location: "Uppada"
        },
        images: [
            "https://i.pinimg.com/736x/98/91/db/9891db20c39e8d3cf9405009583d8720.jpg",
            "https://i.pinimg.com/736x/98/91/db/9891db20c39e8d3cf9405009583d8720.jpg",
            "https://i.pinimg.com/736x/98/91/db/9891db20c39e8d3cf9405009583d8720.jpg",
            "https://i.pinimg.com/736x/98/91/db/9891db20c39e8d3cf9405009583d8720.jpg"
        ],
        historicalSignificance: {
            text: "Uppada sarees are a premium handloom product from the coastal village of Uppada in Andhra Pradesh. These sarees are known for their intricate 'jamdani' work, where the designs are woven into the fabric rather than being printed or embroidered. The art form was introduced by weavers from Bangladesh in the 19th century. Each saree takes 15-20 days to complete, with the weavers creating complex patterns using extra weft technique. The sarees are characterized by their lightweight feel, fine texture, and elaborate designs, making them a favorite among connoisseurs of handloom textiles.",
            image: "https://i.pinimg.com/736x/98/91/db/9891db20c39e8d3cf9405009583d8720.jpg"
        }
    },
    'venkatagiri-cotton': {
        title: "Venkatagiri Cotton",
        price: 3999,
        description: "Fine cotton fabric with traditional motifs",
        artisan: {
            name: "Suresh",
            experience: "15 years",
            location: "Venkatagiri"
        },
        images: [
            "https://i.pinimg.com/736x/18/cd/b8/18cdb88af0af54aa12d43757601e80e3.jpg",
            "https://i.pinimg.com/736x/18/cd/b8/18cdb88af0af54aa12d43757601e80e3.jpg",
            "https://i.pinimg.com/736x/18/cd/b8/18cdb88af0af54aa12d43757601e80e3.jpg",
            "https://i.pinimg.com/736x/18/cd/b8/18cdb88af0af54aa12d43757601e80e3.jpg"
        ],
        historicalSignificance: {
            text: "Venkatagiri cotton is a premium handloom product from the town of Venkatagiri in Andhra Pradesh. The weaving tradition dates back to the 17th century when it received royal patronage from the Velugoti dynasty. The fabric is known for its fine texture, durability, and intricate designs. The weaving process involves using high-quality cotton yarn and traditional pit looms. The fabric is characterized by its lightweight feel, crisp texture, and the distinctive 'kanduva' border. Each piece takes 7-10 days to complete, making it a true labor of love and dedication to traditional craftsmanship.",
            image: "https://i.pinimg.com/736x/18/cd/b8/18cdb88af0af54aa12d43757601e80e3.jpg"
        }
    },
    'dharmavaram-silk': {
        title: "Dharmavaram Silk",
        price: 6999,
        description: "Pure silk saree with rich zari work",
        artisan: {
            name: "Krishna",
            experience: "35 years",
            location: "Dharmavaram"
        },
        images: [
            "https://i.pinimg.com/736x/6b/a4/22/6ba42232c3dc8fd9257b3381806f2b6b.jpg",
            "https://i.pinimg.com/736x/6b/a4/22/6ba42232c3dc8fd9257b3381806f2b6b.jpg",
            "https://i.pinimg.com/736x/6b/a4/22/6ba42232c3dc8fd9257b3381806f2b6b.jpg",
            "https://i.pinimg.com/736x/6b/a4/22/6ba42232c3dc8fd9257b3381806f2b6b.jpg"
        ],
        historicalSignificance: {
            text: "Dharmavaram silk sarees are a premium handloom product from the town of Dharmavaram in Andhra Pradesh. The weaving tradition dates back to the 19th century when it was introduced by weavers from Karnataka. The sarees are known for their rich silk fabric, intricate zari work, and distinctive designs. The weaving process involves using pure silk yarn and traditional pit looms. Each saree takes 15-20 days to complete, with the weavers creating complex patterns using extra weft technique. The sarees are characterized by their heavy feel, rich texture, and elaborate designs, making them a favorite for weddings and special occasions.",
            image: "https://i.pinimg.com/736x/6b/a4/22/6ba42232c3dc8fd9257b3381806f2b6b.jpg"
        }
    },
    'gadwal-cotton-silk': {
        title: "Gadwal Cotton Silk",
        price: 8999,
        description: "Cotton silk blend with temple border",
        artisan: {
            name: "Padma",
            experience: "25 years",
            location: "Gadwal"
        },
        images: [
            "https://i.pinimg.com/736x/08/d5/c6/08d5c60594b2e5ac30b8b0ba2b3d13b2.jpg",
            "https://i.pinimg.com/736x/08/d5/c6/08d5c60594b2e5ac30b8b0ba2b3d13b2.jpg",
            "https://i.pinimg.com/736x/08/d5/c6/08d5c60594b2e5ac30b8b0ba2b3d13b2.jpg",
            "https://i.pinimg.com/736x/08/d5/c6/08d5c60594b2e5ac30b8b0ba2b3d13b2.jpg"
        ],
        historicalSignificance: {
            text: "Gadwal sarees are a unique handloom product from the town of Gadwal in Telangana. The weaving tradition dates back to the 18th century when it received royal patronage from the Gadwal Samsthanam. The sarees are known for their unique combination of cotton body and silk border, known as 'kupadam'. The weaving process involves using cotton yarn for the body and silk yarn for the border, creating a distinctive texture. Each saree takes 10-15 days to complete, with the weavers creating complex patterns using extra weft technique. The sarees are characterized by their lightweight feel, crisp texture, and elaborate temple borders, making them a favorite for both daily wear and special occasions.",
            image: "https://i.pinimg.com/736x/08/d5/c6/08d5c60594b2e5ac30b8b0ba2b3d13b2.jpg"
        }
    }
};

// Cart functionality
let cart = [];

function addToCart(productId) {
    const product = andhraPradeshProducts[productId];
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            title: product.title,
            price: product.price,
            image: product.images[0],
            quantity: 1
        });
    }

    // Show cart notification
    showCartNotification();
    
    // Update mini cart
    updateMiniCart();
    
    // Save cart to localStorage
    saveCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateMiniCart();
    saveCart();
    
    if (cart.length === 0) {
        toggleMiniCart();
    }
}

function updateMiniCart() {
    const miniCartItems = document.getElementById('miniCartItems');
    const miniCartTotal = document.getElementById('miniCartTotal');
    
    if (!miniCartItems || !miniCartTotal) return;
    
    miniCartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.className = 'mini-cart-item';
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="mini-cart-item-image">
            <div class="mini-cart-item-details">
                <div class="mini-cart-item-title">${item.title}</div>
                <div class="mini-cart-item-price">₹${item.price.toLocaleString()}</div>
                <div class="mini-cart-item-quantity">Quantity: ${item.quantity}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        miniCartItems.appendChild(itemElement);
    });

    miniCartTotal.textContent = `₹${total.toLocaleString()}`;
}

function toggleMiniCart() {
    const miniCart = document.getElementById('miniCart');
    if (miniCart) {
        miniCart.classList.toggle('show');
    }
}

function showCartNotification() {
    const notification = document.getElementById('cartNotification');
    if (notification) {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateMiniCart();
    }
}

// Load cart when page loads
document.addEventListener('DOMContentLoaded', loadCart);

// Close mini cart when clicking outside
document.addEventListener('click', function(e) {
    const miniCart = document.getElementById('miniCart');
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    
    if (miniCart && !miniCart.contains(e.target) && !addToCartBtn?.contains(e.target)) {
        miniCart.classList.remove('show');
    }
}); 