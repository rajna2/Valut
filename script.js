const items = [
  { 
    id: 1,
    name: 'Canon EOS R5 Camera',
    category: 'cameras',
    price: 45,
    location: 'San Francisco, CA',
    rating: 4.9,
    reviews: 128,
    description: 'Professional mirrorless camera with 4K video',
    image: 'https://images.unsplash.com/photo-1599664223843-9349c75196bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2Fub24lMjBFT1MlMjBSNSUyMENhbWVyYXxlbnwwfHwwfHx8MA%3D%3Dfit=crop'
  },
  {
    id: 2,
    name: 'DJI Air 2S Drone',
    category: 'drones',
    price: 35,
    location: 'New York, NY',
    rating: 4.8,
    reviews: 95,
    description: '4K camera drone with 31 min flight time',
    image: 'https://images.unsplash.com/photo-1611878583599-5a1ba474063b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8REpJJTIwQWlyJTIwMlMlMjBEcm9uZXxlbnwwfHwwfHx8MA%3D%3Dfit=crop'
  },
  {
    id: 3,
    name: 'Camping Tent Set',
    category: 'camping',
    price: 25,
    location: 'Denver, CO',
    rating: 4.7,
    reviews: 62,
    description: '4-person tent with sleeping bags included',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    name: 'Makita Power Drill Kit',
    category: 'tools',
    price: 15,
    location: 'Austin, TX',
    rating: 4.9,
    reviews: 156,
    description: 'Professional drill set with all accessories',
    image: 'data:image/jpeg;base64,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'
  },
  {
    id: 5,
    name: 'Mountain Bike Pro',
    category: 'sports',
    price: 30,
    location: 'Boulder, CO',
    rating: 4.8,
    reviews: 87,
    description: 'Full suspension mountain bike, excellent condition',
    image: 'https://images.unsplash.com/photo-1673121414328-52eff37bc6d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TW91bnRhaW4lMjBCaWtlJTIwUHJvfGVufDB8fDB8fHwwfit=crop'
  },
  {
    id: 6,
    name: 'Electric Keyboard',
    category: 'instruments',
    price: 20,
    location: 'Los Angeles, CA',
    rating: 4.6,
    reviews: 44,
    description: '88-key weighted keyboard with stand',
    image: 'https://plus.unsplash.com/premium_photo-1664194584291-cfc411d05998?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RWxlY3RyaWMlMjBLZXlib2FyZHxlbnwwfHwwfHx8MA%3D%3Dfit=crop'
  }
];

let cart = [];
let favorites = [];

// ============================================
// 1. SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// 2. MOBILE MENU TOGGLE
// ============================================
function toggleMobileMenu() {
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.style.display = navMenu.style.display === 'none' ? 'flex' : 'none';
  }
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth < 768) {
      navMenu.style.display = 'none';
    }
  });
});

// ============================================
// 3. CATEGORY FILTERING
// ============================================
function filterByCategory(category) {
  const itemsGrid = document.querySelector('.items-grid');
  
  if (category === 'all') {
    displayItems(items);
  } else {
    const filtered = items.filter(item => item.category === category);
    displayItems(filtered);
  }
}

// ============================================
// 4. SEARCH FUNCTIONALITY
// ============================================
function searchItems(query) {
  const filtered = items.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase())
  );
  displayItems(filtered);
}

// Add search input listener
const searchInput = document.querySelector('input[type="search"]');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchItems(e.target.value);
  });
}

// ============================================
// 5. DISPLAY ITEMS DYNAMICALLY
// ============================================
function displayItems(itemsToDisplay) {
  const itemsGrid = document.querySelector('.items-grid');
  if (!itemsGrid) return;

  itemsGrid.innerHTML = itemsToDisplay.map(item => `
    <div class="item-card" data-item-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="item-image">
      <div class="item-info">
        <h3>${item.name}</h3>
        <p class="item-location">📍 ${item.location}</p>
        <p class="item-description">${item.description}</p>
        <div class="item-footer">
          <span class="price">$${item.price}<span class="per-day">/day</span></span>
          <div class="rating">⭐ ${item.rating} (${item.reviews} reviews)</div>
        </div>
        <div class="item-actions" style="margin-top: 1rem; display: flex; gap: 0.5rem;">
          <button class="btn-small" onclick="viewItemDetails(${item.id})" style="flex: 1; padding: 0.5rem; background: #6e1217; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 600;">View Details</button>
          <button class="btn-favorite" onclick="toggleFavorite(${item.id})" style="padding: 0.5rem 1rem; background: transparent; border: 1px solid #6e1217; color: #6e1217; border-radius: 5px; cursor: pointer;">❤️</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ============================================
// 6. ITEM DETAILS MODAL
// ============================================
function viewItemDetails(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  `;

  modal.innerHTML = `
    <div style="background: #eceff2; padding: 2rem; border-radius: 20px; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto; position: relative; box-shadow: 0 10px 40px rgba(0,0,0,0.18);">
      <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: 1rem; right: 1rem; background: #6e1217; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-size: 1.2rem;">×</button>
      
      <div style="background-image: url('${item.image}'); background-size: cover; background-position: center; height: 250px; border-radius: 15px; margin-bottom: 1rem;"></div>
      
      <h2 style="color: #6e1217; margin-bottom: 0.5rem;">${item.name}</h2>
      <p style="color: #555555; margin-bottom: 1rem;">📍 ${item.location}</p>
      
      <p style="color: #2d2d2d; margin-bottom: 1.5rem;">${item.description}</p>
      
      <div style="display: flex; justify-content: space-between; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 2px solid rgba(110,18,23,0.2);">
        <div>
          <p style="color: #777;">Rating</p>
          <p style="color: #6e1217; font-size: 1.2rem;">⭐ ${item.rating} (${item.reviews})</p>
        </div>
        <div>
          <p style="color: #777;">Price</p>
          <p style="color: #6e1217; font-size: 1.5rem; font-weight: bold;">$${item.price}<span style="font-size: 0.8rem; color: #666;">/day</span></p>
        </div>
      </div>
      
      <button onclick="bookItem(${item.id})" style="width: 100%; padding: 1rem; background: linear-gradient(135deg, #6e1217, #4b0b0f); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; font-size: 1rem; margin-bottom: 0.5rem;">Book Now</button>
      <button onclick="this.parentElement.parentElement.remove()" style="width: 100%; padding: 1rem; background: transparent; color: #6e1217; border: 2px solid #6e1217; border-radius: 10px; cursor: pointer; font-weight: 600;">Close</button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}

// ============================================
// 7. BOOKING SYSTEM
// ============================================
function bookItem(itemId) {
  const item = items.find(i => i.id === itemId);
  if (!item) return;

  const modal = document.createElement('div');
  modal.className = 'booking-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  `;

  modal.innerHTML = `
    <div style="background: #eceff2; padding: 2rem; border-radius: 20px; max-width: 500px; width: 90%; box-shadow: 0 10px 40px rgba(0,0,0,0.18);">
      <h2 style="color: #6e1217; margin-bottom: 1rem;">Book ${item.name}</h2>
      
      <form onsubmit="submitBooking(event, ${item.id})">
        <div style="margin-bottom: 1rem;">
          <label style="color: #2d2d2d; display: block; margin-bottom: 0.5rem; font-weight: 600;">Your Name *</label>
          <input type="text" required style="width: 100%; padding: 0.75rem; background: #f0f1f3; border: 2px solid #6e1217; color: #2d2d2d; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="color: #2d2d2d; display: block; margin-bottom: 0.5rem; font-weight: 600;">Email *</label>
          <input type="email" required style="width: 100%; padding: 0.75rem; background: #f0f1f3; border: 2px solid #6e1217; color: #2d2d2d; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="color: #2d2d2d; display: block; margin-bottom: 0.5rem; font-weight: 600;">Start Date *</label>
          <input type="date" required style="width: 100%; padding: 0.75rem; background: #f0f1f3; border: 2px solid #6e1217; color: #2d2d2d; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="color: #2d2d2d; display: block; margin-bottom: 0.5rem; font-weight: 600;">End Date *</label>
          <input type="date" required style="width: 100%; padding: 0.75rem; background: #f0f1f3; border: 2px solid #6e1217; color: #2d2d2d; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="background: #f0f1f3; padding: 1rem; border-radius: 10px; margin-bottom: 1rem; border-left: 4px solid #6e1217;">
          <p style="color: #666666; margin-bottom: 0.5rem;">Estimated Total:</p>
          <p style="color: #6e1217; font-size: 1.5rem; font-weight: bold;">$${item.price} per day</p>
        </div>
        
        <button type="submit" style="width: 100%; padding: 1rem; background: linear-gradient(135deg, #6e1217, #4b0b0f); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; font-size: 1rem; margin-bottom: 0.5rem;">Confirm Booking</button>
        <button type="button" onclick="this.closest('.booking-modal').remove()" style="width: 100%; padding: 1rem; background: transparent; color: #6e1217; border: 2px solid #6e1217; border-radius: 10px; cursor: pointer; font-weight: 600;">Cancel</button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}

function submitBooking(event, itemId) {
  event.preventDefault();
  const item = items.find(i => i.id === itemId);
  
  alert(`✅ Booking confirmed!\n\nItem: ${item.name}\nTotal: $${item.price}/day\n\nYou'll receive a confirmation email shortly.`);
  event.target.closest('.booking-modal').remove();
}

// ============================================
// 8. FAVORITES/WISHLIST
// ============================================
function toggleFavorite(itemId) {
  if (favorites.includes(itemId)) {
    favorites = favorites.filter(id => id !== itemId);
  } else {
    favorites.push(itemId);
  }
  updateFavoritesUI();
  alert(favorites.includes(itemId) ? '❤️ Added to favorites!' : '💔 Removed from favorites');
}

function updateFavoritesUI() {
  document.querySelectorAll('.btn-favorite').forEach(btn => {
    const itemCard = btn.closest('.item-card');
    const itemId = parseInt(itemCard.dataset.itemId);
    btn.style.color = favorites.includes(itemId) ? '#FF69B4' : '#FFB6D9';
    btn.style.borderColor = favorites.includes(itemId) ? '#FF69B4' : '#FFB6D9';
  });
}

// ============================================
// 9. SIGN UP FORM
// ============================================
function openSignUp() {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  `;

  modal.innerHTML = `
    <div style="background: white; padding: 2rem; border-radius: 20px; max-width: 500px; width: 90%; box-shadow: 0 10px 40px rgba(0,0,0,0.3);">
      <h2 style="color: #9B7FBB; margin-bottom: 1rem;">Create Your Account</h2>
      
      <form onsubmit="submitSignUp(event)">
        <div style="margin-bottom: 1rem;">
          <label style="color: #2D1B2E; display: block; margin-bottom: 0.5rem; font-weight: 600;">Full Name *</label>
          <input type="text" required style="width: 100%; padding: 0.75rem; background: #FFF5F9; border: 2px solid #FFB6D9; color: #2D1B2E; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="color: #2D1B2E; display: block; margin-bottom: 0.5rem; font-weight: 600;">Email *</label>
          <input type="email" required style="width: 100%; padding: 0.75rem; background: #FFF5F9; border: 2px solid #FFB6D9; color: #2D1B2E; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="color: #2D1B2E; display: block; margin-bottom: 0.5rem; font-weight: 600;">Password *</label>
          <input type="password" required style="width: 100%; padding: 0.75rem; background: #FFF5F9; border: 2px solid #FFB6D9; color: #2D1B2E; border-radius: 8px; font-size: 1rem;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="color: #2D1B2E; display: block;">
            <input type="checkbox" required style="margin-right: 0.5rem;"> I agree to the Terms of Service
          </label>
        </div>
        
        <button type="submit" style="width: 100%; padding: 1rem; background: linear-gradient(135deg, #9B7FBB, #FF69B4); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; font-size: 1rem; margin-bottom: 0.5rem;">Create Account</button>
        <button type="button" onclick="this.closest('div').parentElement.remove()" style="width: 100%; padding: 1rem; background: transparent; color: #9B7FBB; border: 2px solid #9B7FBB; border-radius: 10px; cursor: pointer; font-weight: 600;">Cancel</button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);
}

function submitSignUp(event) {
  event.preventDefault();
  alert('✅ Account created successfully!\n\nWelcome to Valut! You can now start browsing and booking gear.');
  event.target.closest('div').parentElement.remove();
}

// ============================================
// 10. BUTTON EVENT LISTENERS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Sign up buttons
  document.querySelectorAll('.btn-signup, .btn-primary-large:first-of-type').forEach(btn => {
    btn.addEventListener('click', openSignUp);
  });

  // Start browsing button
  const startBrowsingBtn = document.querySelector('.btn-primary');
  if (startBrowsingBtn) {
    startBrowsingBtn.addEventListener('click', () => {
      document.querySelector('#browse').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // List items button
  const listItemsBtn = document.querySelector('.btn-secondary-large');
  if (listItemsBtn) {
    listItemsBtn.addEventListener('click', () => {
      alert('📝 Ready to list your gear?\n\nWe\'ll help you create a listing in just a few minutes!\n\nFeature coming soon...');
    });
  }

  // Initialize items display
  displayItems(items);
});

// ============================================
// 11. ADD ANIMATIONS
// ============================================
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .item-card {
    animation: slideIn 0.5s ease-out;
  }

  .category-card:hover {
    animation: slideIn 0.3s ease-out;
  }

  .modal, .booking-modal {
    animation: fadeIn 0.3s ease-out;
  }

  button {
    transition: all 0.3s ease;
  }

  button:hover {
    transform: translateY(-2px);
  }

  input, textarea {
    transition: border-color 0.3s ease;
  }

  input:focus, textarea:focus {
    outline: none;
    border-color: #FFB6D9 !important;
  }
`;
document.head.appendChild(style);

// ============================================
// 12. CART FUNCTIONALITY
// ============================================
function addToCart(itemId) {
  const item = items.find(i => i.id === itemId);
  if (item) {
    cart.push(item);
    alert(`✅ ${item.name} added to cart!`);
  }
}

// ============================================
// 13. RESPONSIVE DESIGN HELPER
// ============================================
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) navMenu.style.display = 'flex';
  }
});

console.log('✅ Valut Interactive Features Loaded!');
console.log('Available functions: searchItems(), filterByCategory(), viewItemDetails(), bookItem(), toggleFavorite(), openSignUp()');