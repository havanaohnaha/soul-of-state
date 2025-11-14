document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.profile-nav a');
    const sections = document.querySelectorAll('.profile-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Show corresponding section
            const targetId = link.getAttribute('href').substring(1);
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Profile form submission
    const profileForm = document.querySelector('.profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Here you would typically send the form data to your backend
            alert('Profile updated successfully!');
        });
    }

    // Avatar upload functionality
    const editAvatarBtn = document.querySelector('.edit-avatar');
    if (editAvatarBtn) {
        editAvatarBtn.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        document.querySelector('.profile-avatar img').src = e.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            };
            
            input.click();
        });
    }

    // Wishlist item actions
    const wishlistItems = document.querySelectorAll('.wishlist-item');
    wishlistItems.forEach(item => {
        const addToCartBtn = item.querySelector('.btn-primary');
        const removeBtn = item.querySelector('.btn-icon');
        
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                // Here you would typically add the item to cart
                alert('Item added to cart!');
            });
        }
        
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                if (confirm('Are you sure you want to remove this item from your wishlist?')) {
                    item.remove();
                }
            });
        }
    });

    // Address management
    const addAddressBtn = document.querySelector('.add-address');
    if (addAddressBtn) {
        addAddressBtn.addEventListener('click', () => {
            // Here you would typically show an address form modal
            alert('Add new address functionality would be implemented here');
        });
    }

    // Settings toggles
    const settingToggles = document.querySelectorAll('.switch input');
    settingToggles.forEach(toggle => {
        toggle.addEventListener('change', () => {
            const setting = toggle.closest('.setting-item').querySelector('span').textContent;
            const status = toggle.checked ? 'enabled' : 'disabled';
            // Here you would typically save the setting to your backend
            console.log(`${setting} ${status}`);
        });
    });

    // Order details view
    const viewDetailsBtns = document.querySelectorAll('.order-footer .btn-secondary');
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const orderId = btn.closest('.order-card').querySelector('.order-id').textContent;
            // Here you would typically show order details modal
            alert(`View details for ${orderId}`);
        });
    });
}); 