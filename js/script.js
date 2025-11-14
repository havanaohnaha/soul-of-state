// Data for states
const states = [
    {
        name: "Andhra Pradesh",
        image: "images/states/wallpapers/andhra-pradesh.jpg",
        description: "Known for its rich cultural heritage, classical dance forms, and delicious cuisine.",
        tags: ["Culture", "Dance", "Cuisine"]
    },
    {
        name: "Arunachal Pradesh",
        image: "images/states/wallpapers/arunachal-pradesh.jpg",
        description: "Land of the rising sun, home to diverse tribal cultures and pristine natural beauty.",
        tags: ["Tribal", "Nature", "Adventure"]
    },
    {
        name: "Assam",
        image: "images/states/wallpapers/assam.jpg",
        description: "Famous for its tea gardens, silk production, and the vibrant Bihu festival.",
        tags: ["Tea", "Silk", "Festivals"]
    },
    {
        name: "Bihar",
        image: "images/states/wallpapers/bihar.jpg",
        description: "Ancient land of learning and enlightenment, home to Nalanda and Bodh Gaya.",
        tags: ["History", "Buddhism", "Education"]
    },
    {
        name: "Chhattisgarh",
        image: "images/states/wallpapers/chhattisgarh.jpg",
        description: "Known for its tribal culture, traditional crafts, and ancient temples.",
        tags: ["Tribal", "Crafts", "Temples"]
    },
    {
        name: "Goa",
        image: "images/states/wallpapers/goa.jpg",
        description: "Famous for its beaches, Portuguese architecture, and vibrant nightlife.",
        tags: ["Beaches", "Architecture", "Culture"]
    },
    {
        name: "Gujarat",
        image: "images/states/wallpapers/gujarat.jpg",
        description: "Land of Mahatma Gandhi, known for its business acumen and colorful festivals.",
        tags: ["Business", "Festivals", "Heritage"]
    },
    {
        name: "Haryana",
        image: "images/states/wallpapers/haryana.jpg",
        description: "Known for its agricultural prosperity and rich cultural heritage.",
        tags: ["Agriculture", "Culture", "Sports"]
    },
    {
        name: "Himachal Pradesh",
        image: "images/states/wallpapers/himachal-pradesh.jpg",
        description: "Land of snow-capped mountains, apple orchards, and ancient temples.",
        tags: ["Mountains", "Temples", "Adventure"]
    },
    {
        name: "Jharkhand",
        image: "images/states/wallpapers/jharkhand.jpg",
        description: "Rich in tribal culture, mineral resources, and natural beauty.",
        tags: ["Tribal", "Minerals", "Nature"]
    },
    {
        name: "Karnataka",
        image: "images/states/wallpapers/karnataka.jpg",
        description: "Home to ancient temples, classical music, and technological innovation.",
        tags: ["Temples", "Music", "Technology"]
    },
    {
        name: "Kerala",
        image: "images/states/wallpapers/kerala.jpg",
        description: "God's Own Country, famous for its backwaters, Ayurveda, and cultural heritage.",
        tags: ["Backwaters", "Ayurveda", "Culture"]
    },
    {
        name: "Madhya Pradesh",
        image: "images/states/wallpapers/madhya-pradesh.jpg",
        description: "Heart of India, known for its ancient monuments and wildlife sanctuaries.",
        tags: ["Heritage", "Wildlife", "Temples"]
    },
    {
        name: "Maharashtra",
        image: "images/states/wallpapers/maharashtra.jpg",
        description: "Land of Maratha warriors, Bollywood, and diverse cultural heritage.",
        tags: ["History", "Cinema", "Culture"]
    },
    {
        name: "Manipur",
        image: "images/states/wallpapers/manipur.jpg",
        description: "Known for its classical dance forms, natural beauty, and rich traditions.",
        tags: ["Dance", "Nature", "Culture"]
    },
    {
        name: "Meghalaya",
        image: "images/states/wallpapers/meghalaya.jpg",
        description: "Abode of clouds, famous for its living root bridges and tribal culture.",
        tags: ["Nature", "Tribal", "Adventure"]
    },
    {
        name: "Mizoram",
        image: "images/states/wallpapers/mizoram.jpg",
        description: "Land of the highlanders, known for its vibrant festivals and natural beauty.",
        tags: ["Festivals", "Nature", "Culture"]
    },
    {
        name: "Nagaland",
        image: "images/states/wallpapers/nagaland.jpg",
        description: "Home to diverse tribal cultures and the famous Hornbill Festival.",
        tags: ["Tribal", "Festivals", "Culture"]
    },
    {
        name: "Odisha",
        image: "images/states/wallpapers/odisha.jpg",
        description: "Known for its ancient temples, classical dance, and tribal heritage.",
        tags: ["Temples", "Dance", "Heritage"]
    },
    {
        name: "Punjab",
        image: "images/states/wallpapers/punjab.jpg",
        description: "Land of five rivers, known for its vibrant culture and agricultural prosperity.",
        tags: ["Culture", "Agriculture", "Food"]
    },
    {
        name: "Rajasthan",
        image: "images/states/wallpapers/rajasthan.jpg",
        description: "Land of Kings, known for its magnificent palaces and desert landscapes.",
        tags: ["Heritage", "Culture", "Architecture"]
    },
    {
        name: "Sikkim",
        image: "images/states/wallpapers/sikkim.jpg",
        description: "Land of mystic mountains, known for its Buddhist culture and natural beauty.",
        tags: ["Mountains", "Buddhism", "Nature"]
    },
    {
        name: "Tamil Nadu",
        image: "images/states/wallpapers/tamil-nadu.jpg",
        description: "Known for its ancient temples, classical arts, and rich cultural heritage.",
        tags: ["Temples", "Arts", "Culture"]
    },
    {
        name: "Telangana",
        image: "images/states/wallpapers/telangana.jpg",
        description: "Land of Nizams, known for its rich history and cultural diversity.",
        tags: ["History", "Culture", "Heritage"]
    },
    {
        name: "Tripura",
        image: "images/states/wallpapers/tripura.jpg",
        description: "Known for its royal palaces, tribal culture, and natural beauty.",
        tags: ["Palaces", "Tribal", "Nature"]
    },
    {
        name: "Uttar Pradesh",
        image: "images/states/wallpapers/uttar-pradesh.jpg",
        description: "Home to the Taj Mahal, Varanasi, and rich cultural heritage.",
        tags: ["Heritage", "Culture", "Temples"]
    },
    {
        name: "Uttarakhand",
        image: "images/states/wallpapers/utrakhand.jpg",
        description: "Dev Bhoomi, known for its sacred temples and Himalayan beauty.",
        tags: ["Temples", "Mountains", "Spirituality"]
    },
    {
        name: "West Bengal",
        image: "images/states/wallpapers/west-bengal.jpg",
        description: "Land of literature, art, and cultural renaissance.",
        tags: ["Literature", "Art", "Culture"]
    }
];

// Data for heritage sites
const heritageSites = [
    {
        name: "Taj Mahal",
        image: "images/heritage/taj-mahal.jpg",
        location: "Agra, Uttar Pradesh",
        description: "A stunning white marble mausoleum and one of the Seven Wonders of the World.",
        features: ["Architecture", "History", "UNESCO"],
        isUnesco: true
    },
    {
        name: "Hampi",
        image: "images/heritage/hampi.jpg",
        location: "Karnataka",
        description: "The ruins of the medieval Hindu kingdom of Vijayanagara.",
        features: ["Ruins", "Temples", "UNESCO"],
        isUnesco: true
    },
    {
        name: "Khajuraho",
        image: "images/heritage/khajuraho.jpg",
        location: "Madhya Pradesh",
        description: "Famous for its ancient temples with intricate sculptures.",
        features: ["Temples", "Sculptures", "UNESCO"],
        isUnesco: true
    },
    {
        name: "Konark Sun Temple",
        image: "images/heritage/konark.jpg",
        location: "Odisha",
        description: "A 13th-century temple dedicated to the Sun God.",
        features: ["Architecture", "History", "UNESCO"],
        isUnesco: true
    },
    {
        name: "Ajanta Caves",
        image: "images/heritage/ajanta.jpg",
        location: "Maharashtra",
        description: "Ancient Buddhist cave monuments with beautiful paintings.",
        features: ["Caves", "Paintings", "UNESCO"],
        isUnesco: true
    },
    {
        name: "Ellora Caves",
        image: "images/heritage/ellora.jpg",
        location: "Maharashtra",
        description: "Rock-cut cave temples representing three major religions.",
        features: ["Caves", "Temples", "UNESCO"],
        isUnesco: true
    }
];

// Function to create state card HTML
function createStateCard(state) {
    return `
        <div class="state-card">
            <div class="state-image">
                <img src="${state.image}" alt="${state.name}">
                <div class="state-image-overlay"></div>
                <h3 class="state-name">${state.name}</h3>
            </div>
            <div class="state-content">
                <p>${state.description}</p>
                <div class="tags">
                    ${state.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <a href="states/${state.name.toLowerCase().replace(/\s+/g, '-')}.html" class="state-link">Explore ${state.name} →</a>
            </div>
        </div>
    `;
}

// Function to create heritage site card HTML
function createHeritageCard(site) {
    return `
        <div class="heritage-card">
            <div class="heritage-image">
                <img src="${site.image}" alt="${site.name}">
                ${site.isUnesco ? '<span class="heritage-badge">UNESCO</span>' : ''}
            </div>
            <div class="heritage-content">
                <div class="heritage-location">
                    <span class="heritage-location-icon"></span>
                    ${site.location}
                </div>
                <h3 class="heritage-title">${site.name}</h3>
                <p class="heritage-desc">${site.description}</p>
                <div class="heritage-features">
                    ${site.features.map(feature => `<span class="heritage-feature">${feature}</span>`).join('')}
                </div>
                <a href="heritage/${site.name.toLowerCase().replace(/\s+/g, '-')}.html" class="heritage-link">Learn More →</a>
            </div>
        </div>
    `;
}

// Load content when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Load states
    const statesGrid = document.querySelector('.states-grid');
    if (statesGrid) {
        statesGrid.innerHTML = states.map(createStateCard).join('');
    }

    // Load heritage sites
    const heritageGrid = document.querySelector('.heritage-grid');
    if (heritageGrid) {
        heritageGrid.innerHTML = heritageSites.map(createHeritageCard).join('');
    }

    // Handle image loading errors
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            this.src = 'images/placeholder.jpg';
        };
    });

    // Return to top button functionality
    const returnBtn = document.querySelector('.return-btn');
    if (returnBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                returnBtn.style.display = 'flex';
            } else {
                returnBtn.style.display = 'none';
            }
        });

        returnBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Handle form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput) {
                alert('Thank you for subscribing!');
                emailInput.value = '';
            }
        });
    });
}); 