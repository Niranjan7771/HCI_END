/* ============================================
   QuickBite End-Sem - App Logic
   Screen navigation, interactions, HCI features
   ============================================ */

(function() {
    'use strict';

    // ---- State ----
    const state = {
        currentScreen: 'splash-screen',
        onboardingSlide: 0,
        bannerIndex: 0,
        cartCount: 2,
        selectedRestaurant: 'pizza-palace',
        restaurantVegOnly: false,
        history: [],
        cartItems: {
            'margherita': 1,
            'pepperoni': 1
        },
        appliedCoupon: 'WELCOME40',
        discountValue: 40,
        deliveryFee: 25,
        platformFee: 5,
        gstCharge: 30,
        preferences: {
            darkMode: false,
            highContrast: false,
            colorBlindMode: false,
            largeTargets: false,
            reduceMotion: false,
            screenReaderSupport: true,
            textSize: 3
        }
    };

    const menuCatalog = {
        'margherita': {
            name: 'Margherita Pizza',
            price: 248,
            emoji: '🍕',
            type: 'veg',
            note: 'Regular | Extra Cheese',
            description: 'Classic delight with mozzarella cheese and fresh basil on a thin crust',
            tags: [
                { label: '⭐ Bestseller', className: 'bestseller' },
                { label: '4.5 ★', className: 'rating' }
            ]
        },
        'pepperoni': {
            name: 'Pepperoni Pizza',
            price: 349,
            emoji: '🍕',
            type: 'nonveg',
            note: 'Medium',
            description: 'Loaded with spicy pepperoni and extra mozzarella cheese',
            tags: [
                { label: '🔥 Popular', className: 'trending' }
            ]
        },
        'garlic-bread': {
            name: 'Garlic Bread',
            price: 99,
            emoji: '🍞',
            type: 'veg',
            note: 'Classic garlic butter',
            description: 'Freshly baked with garlic butter and herbs'
        },
        'pasta-alfredo': {
            name: 'Pasta Alfredo',
            price: 229,
            emoji: '🍝',
            type: 'veg',
            note: 'Creamy white sauce',
            description: 'Creamy white sauce pasta with mushrooms and bell peppers'
        },
        'chicken-wings': {
            name: 'Chicken Wings',
            price: 249,
            emoji: '🍗',
            type: 'nonveg',
            note: 'Signature hot sauce',
            description: 'Crispy fried wings tossed in signature hot sauce',
            tags: [
                { label: '🌶 Spicy', className: 'spicy' }
            ]
        },
        'cold-coffee': {
            name: 'Cold Coffee',
            price: 129,
            emoji: '☕',
            type: 'veg',
            note: 'Chilled with chocolate',
            description: 'Refreshing iced coffee with cream and chocolate'
        },
        'chicken-biryani': {
            name: 'Chicken Dum Biryani',
            price: 269,
            emoji: '🍛',
            type: 'nonveg',
            note: 'Serves 1 | Extra masala',
            description: 'Slow-cooked basmati rice layered with spiced chicken and saffron',
            tags: [
                { label: '🔥 Trending', className: 'trending' },
                { label: '4.7 ★', className: 'rating' }
            ]
        },
        'veg-biryani': {
            name: 'Paneer Veg Biryani',
            price: 229,
            emoji: '🍚',
            type: 'veg',
            note: 'Serves 1 | Mild spice',
            description: 'Fragrant rice tossed with paneer, mint, and caramelized onions'
        },
        'mutton-kebab': {
            name: 'Mutton Seekh Kebab',
            price: 249,
            emoji: '🍢',
            type: 'nonveg',
            note: '6 pieces',
            description: 'Juicy charcoal-grilled kebabs with green chutney'
        },
        'raita': {
            name: 'Boondi Raita',
            price: 69,
            emoji: '🥣',
            type: 'veg',
            note: 'Cooling side',
            description: 'Fresh curd, roasted cumin, and crunchy boondi'
        },
        'kesar-lassi': {
            name: 'Kesar Lassi',
            price: 89,
            emoji: '🥛',
            type: 'veg',
            note: 'Sweet saffron',
            description: 'Creamy yogurt drink topped with pistachio'
        },
        'caesar-salad': {
            name: 'Caesar Crunch Salad',
            price: 209,
            emoji: '🥗',
            type: 'veg',
            note: 'Romaine | parmesan',
            description: 'A crisp salad with toasted seeds and creamy dressing',
            tags: [
                { label: '💚 Light', className: 'healthy' }
            ]
        },
        'protein-bowl': {
            name: 'Protein Power Bowl',
            price: 249,
            emoji: '🥙',
            type: 'veg',
            note: 'Quinoa | chickpeas',
            description: 'A balanced bowl with roasted vegetables, hummus, and seeds',
            tags: [
                { label: '⚡ High protein', className: 'healthy' }
            ]
        },
        'mexican-bowl': {
            name: 'Mexican Rice Bowl',
            price: 229,
            emoji: '🌯',
            type: 'veg',
            note: 'Beans | salsa',
            description: 'Chipotle rice, beans, corn, salsa, and avocado crema'
        },
        'avocado-toast': {
            name: 'Avocado Toast',
            price: 189,
            emoji: '🥑',
            type: 'veg',
            note: 'Whole grain',
            description: 'Sourdough toast with smashed avocado and chili flakes'
        },
        'green-smoothie': {
            name: 'Green Glow Smoothie',
            price: 159,
            emoji: '🥤',
            type: 'veg',
            note: 'Spinach | mango',
            description: 'A fresh blend of greens, mango, banana, and chia'
        },
        'whopper': {
            name: 'Flame Grilled Whopper',
            price: 229,
            emoji: '🍔',
            type: 'nonveg',
            note: 'Double patty available',
            description: 'Char-grilled burger with onions, tomatoes, lettuce, and smoky sauce',
            tags: [
                { label: '⭐ Bestseller', className: 'bestseller' }
            ]
        },
        'peri-fries': {
            name: 'Peri Peri Fries',
            price: 109,
            emoji: '🍟',
            type: 'veg',
            note: 'Seasoned',
            description: 'Crispy fries dusted with spicy peri seasoning'
        },
        'crispy-chicken-burger': {
            name: 'Crispy Chicken Burger',
            price: 199,
            emoji: '🍔',
            type: 'nonveg',
            note: 'Buttermilk fried',
            description: 'Crunchy chicken fillet with mayo and pickles'
        },
        'choco-shake': {
            name: 'Choco Shake',
            price: 139,
            emoji: '🥤',
            type: 'veg',
            note: 'Thick shake',
            description: 'Chocolate milkshake finished with whipped cream'
        },
        'hakka-noodles': {
            name: 'Hakka Noodles',
            price: 199,
            emoji: '🍜',
            type: 'veg',
            note: 'Street-style wok toss',
            description: 'Wok-tossed noodles with vegetables and smoky soy glaze',
            tags: [
                { label: '🔥 Wok fresh', className: 'trending' }
            ]
        },
        'chilli-paneer': {
            name: 'Chilli Paneer',
            price: 219,
            emoji: '🧆',
            type: 'veg',
            note: 'Indo-Chinese',
            description: 'Paneer cubes tossed with peppers, onions, and chili sauce'
        },
        'veg-manchurian': {
            name: 'Veg Manchurian',
            price: 189,
            emoji: '🥡',
            type: 'veg',
            note: '6 pieces',
            description: 'Crisp veggie dumplings in glossy Manchurian sauce'
        },
        'thai-curry': {
            name: 'Thai Basil Curry',
            price: 239,
            emoji: '🍲',
            type: 'veg',
            note: 'Coconut broth',
            description: 'Silky curry with jasmine rice, basil, and roasted vegetables'
        },
        'cappuccino': {
            name: 'Cappuccino',
            price: 119,
            emoji: '☕',
            type: 'veg',
            note: 'Single origin',
            description: 'Balanced espresso with silky milk foam'
        },
        'cold-brew': {
            name: 'Cold Brew Tonic',
            price: 149,
            emoji: '🧋',
            type: 'veg',
            note: 'Citrus sparkle',
            description: 'Smooth cold brew finished with tonic and orange zest'
        },
        'croissant-sandwich': {
            name: 'Croissant Sandwich',
            price: 189,
            emoji: '🥐',
            type: 'veg',
            note: 'Cafe special',
            description: 'Flaky croissant packed with pesto, tomato, and cheese'
        },
        'tiramisu-cup': {
            name: 'Tiramisu Cup',
            price: 169,
            emoji: '🍮',
            type: 'veg',
            note: 'Coffee-soaked layers',
            description: 'Creamy tiramisu with cocoa dusting in a travel-friendly cup'
        },
        'red-velvet-cake': {
            name: 'Red Velvet Slice',
            price: 159,
            emoji: '🍰',
            type: 'veg',
            note: 'Cream cheese frosting',
            description: 'Soft, rich cake layered with cream cheese'
        },
        'brownie-box': {
            name: 'Warm Brownie Box',
            price: 149,
            emoji: '🧁',
            type: 'veg',
            note: 'Serves 2',
            description: 'Fudgy brownie cubes with dark chocolate drizzle'
        },
        'cheesecake-jar': {
            name: 'Blueberry Cheesecake Jar',
            price: 169,
            emoji: '🍧',
            type: 'veg',
            note: 'Chilled dessert',
            description: 'Creamy cheesecake with biscuit crumble and blueberry compote'
        },
        'fruit-tart': {
            name: 'Fresh Fruit Tart',
            price: 179,
            emoji: '🥧',
            type: 'veg',
            note: 'Seasonal fruits',
            description: 'Buttery tart shell with vanilla cream and glazed fruit'
        }
    };

    const couponMap = {
        WELCOME40: 40,
        QUICK30: 30,
        SAFE20: 20,
        SAVE50: 50
    };

    const restaurantCatalog = {
        'pizza-palace': {
            name: 'Pizza Palace',
            emoji: '🍕',
            cuisine: 'Italian, Pizza, Fast Food, Pasta',
            address: 'Sector 17, Hyderabad',
            rating: '4.5',
            ratingLabel: '1.2K ratings',
            deliveryTime: '25 min',
            forTwo: '₹200',
            offer: '50% OFF up to ₹100 | Use code QUICKBITE50',
            banner: 'linear-gradient(135deg, #FF6B35, #FF8C42)',
            menuTitle: 'Recommended',
            etaText: '25-30 minutes',
            etaMinutes: '18 min',
            progress: 55,
            mapNote: 'Rider near Road No. 12',
            menu: ['margherita', 'pepperoni', 'garlic-bread', 'pasta-alfredo', 'chicken-wings', 'cold-coffee']
        },
        'biryani-house': {
            name: 'Biryani House',
            emoji: '🍛',
            cuisine: 'Biryani, Mughlai, North Indian',
            address: 'Gachibowli, Hyderabad',
            rating: '4.7',
            ratingLabel: '2.4K ratings',
            deliveryTime: '30 min',
            forTwo: '₹300',
            offer: 'Free Delivery on dum specials | Auto-applied above ₹299',
            banner: 'linear-gradient(135deg, #F39C12, #F7B733)',
            menuTitle: 'Chef Specials',
            etaText: '28-32 minutes',
            etaMinutes: '20 min',
            progress: 48,
            mapNote: 'Rider just crossed Biodiversity Junction',
            menu: ['chicken-biryani', 'veg-biryani', 'mutton-kebab', 'raita', 'kesar-lassi']
        },
        'green-bowl': {
            name: 'Green Bowl',
            emoji: '🥗',
            cuisine: 'Salads, Healthy, Bowls, Smoothies',
            address: 'Madhapur, Hyderabad',
            rating: '4.6',
            ratingLabel: '980 ratings',
            deliveryTime: '20 min',
            forTwo: '₹250',
            offer: '30% OFF for new users | Healthy combos from ₹199',
            banner: 'linear-gradient(135deg, #00B894, #55EFC4)',
            menuTitle: 'Fresh Picks',
            etaText: '18-22 minutes',
            etaMinutes: '14 min',
            progress: 64,
            mapNote: 'Rider on the final turn near Inorbit Mall',
            menu: ['caesar-salad', 'protein-bowl', 'mexican-bowl', 'avocado-toast', 'green-smoothie']
        },
        'burger-king': {
            name: 'Burger King',
            emoji: '🍔',
            cuisine: 'Burgers, American, Fast Food',
            address: 'Jubilee Hills, Hyderabad',
            rating: '4.3',
            ratingLabel: '1.7K ratings',
            deliveryTime: '19 min',
            forTwo: '₹150',
            offer: 'Buy 1 Get 1 on selected burgers | Late-night combo live',
            banner: 'linear-gradient(135deg, #E74C3C, #FF8A65)',
            menuTitle: 'Fan Favorites',
            etaText: '15-20 minutes',
            etaMinutes: '12 min',
            progress: 67,
            mapNote: 'Rider heading through Jubilee Check Post',
            menu: ['whopper', 'crispy-chicken-burger', 'peri-fries', 'choco-shake']
        },
        'street-wok': {
            name: 'Street Wok',
            emoji: '🍜',
            cuisine: 'Chinese, Thai, Noodles, Bowls',
            address: 'Kondapur, Hyderabad',
            rating: '4.4',
            ratingLabel: '860 ratings',
            deliveryTime: '24 min',
            forTwo: '₹260',
            offer: 'Flat ₹75 OFF on wok combos after 9 PM',
            banner: 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
            menuTitle: 'Wok Tossed',
            etaText: '22-27 minutes',
            etaMinutes: '16 min',
            progress: 58,
            mapNote: 'Rider weaving through Botanical Garden Road',
            menu: ['hakka-noodles', 'chilli-paneer', 'veg-manchurian', 'thai-curry']
        },
        'brew-yard': {
            name: 'Brew Yard',
            emoji: '☕',
            cuisine: 'Cafe, Coffee, Sandwiches, Desserts',
            address: 'Banjara Hills, Hyderabad',
            rating: '4.5',
            ratingLabel: '640 ratings',
            deliveryTime: '21 min',
            forTwo: '₹280',
            offer: 'Free croissant with 2 specialty coffees',
            banner: 'linear-gradient(135deg, #7F5539, #B08968)',
            menuTitle: 'Cafe Essentials',
            etaText: '18-24 minutes',
            etaMinutes: '15 min',
            progress: 61,
            mapNote: 'Rider paused at the cafe pickup bay',
            menu: ['cappuccino', 'cold-brew', 'croissant-sandwich', 'tiramisu-cup']
        },
        'sugar-cloud': {
            name: 'Sugar Cloud',
            emoji: '🍰',
            cuisine: 'Desserts, Cakes, Bakery',
            address: 'Hitech City, Hyderabad',
            rating: '4.8',
            ratingLabel: '410 ratings',
            deliveryTime: '22 min',
            forTwo: '₹320',
            offer: 'Weekend dessert box at 25% OFF',
            banner: 'linear-gradient(135deg, #F78FB3, #FDCBDF)',
            menuTitle: 'Sweet Picks',
            etaText: '20-25 minutes',
            etaMinutes: '16 min',
            progress: 60,
            mapNote: 'Rider is leaving the bakery lane now',
            menu: ['red-velvet-cake', 'brownie-box', 'cheesecake-jar', 'fruit-tart']
        }
    };

    const screenJumpMap = {
        '1': 'splash-screen',
        '2': 'onboarding-screen',
        '3': 'login-screen',
        '4': 'home-screen',
        '5': 'search-screen',
        '6': 'restaurant-screen',
        '7': 'cart-screen',
        '8': 'payment-screen',
        '9': 'confirmation-screen',
        '0': 'tracking-screen',
        'Q': 'orders-screen',
        'W': 'profile-screen',
        'E': 'help-screen',
        'R': 'notifications-screen',
        'T': 'address-screen',
        'Y': 'favorites-screen',
        'U': 'accessibility-screen',
        'I': 'rating-screen',
        'O': 'customize-screen'
    };

    const navLabelMap = {
        'Home': 'home-screen',
        'Search': 'search-screen',
        'Cart': 'cart-screen',
        'Orders': 'orders-screen',
        'Profile': 'profile-screen'
    };

    // ---- Helpers ----
    const $ = (sel, ctx) => (ctx || document).querySelector(sel);
    const $$ = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];

    function formatCurrency(value) {
        return `₹${Math.max(0, Math.round(value))}`;
    }

    function getCartItemCount() {
        return Object.values(state.cartItems).reduce((sum, quantity) => sum + quantity, 0);
    }

    function getItemTotal() {
        return Object.entries(state.cartItems).reduce((sum, [key, quantity]) => {
            return sum + ((menuCatalog[key]?.price || 0) * quantity);
        }, 0);
    }

    function getDiscountAmount() {
        return state.appliedCoupon ? state.discountValue : 0;
    }

    function getGrandTotal() {
        if (getCartItemCount() === 0) {
            return 0;
        }
        return getItemTotal() + state.deliveryFee + state.platformFee + state.gstCharge - getDiscountAmount();
    }

    function getCurrentRestaurant() {
        return restaurantCatalog[state.selectedRestaurant] || restaurantCatalog['pizza-palace'];
    }

    function resolveRestaurantKey(source) {
        const text = (source || '').toLowerCase();
        const mapping = [
            ['pizza', 'pizza-palace'],
            ['italian', 'pizza-palace'],
            ['biryani', 'biryani-house'],
            ['indian', 'biryani-house'],
            ['burger', 'burger-king'],
            ['healthy', 'green-bowl'],
            ['salad', 'green-bowl'],
            ['bowl', 'green-bowl'],
            ['mexican', 'green-bowl'],
            ['noodles', 'street-wok'],
            ['chinese', 'street-wok'],
            ['thai', 'street-wok'],
            ['japanese', 'street-wok'],
            ['coffee', 'brew-yard'],
            ['cafe', 'brew-yard'],
            ['cake', 'sugar-cloud'],
            ['dessert', 'sugar-cloud']
        ];

        const match = mapping.find(([keyword]) => text.includes(keyword));
        return match ? match[1] : 'pizza-palace';
    }

    function getSelectedAddressLabel() {
        const selected = $('#address-screen .address-card-full.selected .address-details h5');
        return selected ? selected.textContent.trim() : 'Your Home';
    }

    function getTextSizeAdjust(value) {
        return {
            1: '92%',
            2: '100%',
            3: '108%',
            4: '116%',
            5: '124%'
        }[value] || '108%';
    }

    function applyPreferences() {
        const body = document.body;
        if (!body) return;

        body.classList.toggle('theme-dark', state.preferences.darkMode);
        body.classList.toggle('theme-high-contrast', state.preferences.highContrast);
        body.classList.toggle('theme-colorblind', state.preferences.colorBlindMode);
        body.classList.toggle('theme-large-targets', state.preferences.largeTargets);
        body.classList.toggle('theme-reduce-motion', state.preferences.reduceMotion);
        body.classList.toggle('theme-screen-reader', state.preferences.screenReaderSupport);

        document.documentElement.style.webkitTextSizeAdjust = getTextSizeAdjust(state.preferences.textSize);

        const controlMap = {
            'dark-mode-toggle': state.preferences.darkMode,
            'high-contrast-toggle': state.preferences.highContrast,
            'color-blind-toggle': state.preferences.colorBlindMode,
            'large-targets-toggle': state.preferences.largeTargets,
            'screen-reader-toggle': state.preferences.screenReaderSupport,
            'reduce-motion-toggle': state.preferences.reduceMotion
        };

        Object.entries(controlMap).forEach(([id, value]) => {
            const input = document.getElementById(id);
            if (input && input.checked !== value) {
                input.checked = value;
            }
        });

        const slider = document.getElementById('text-size-range');
        if (slider && slider.value !== String(state.preferences.textSize)) {
            slider.value = String(state.preferences.textSize);
        }
    }

    function buildRestaurantMenuItem(itemKey) {
        const item = menuCatalog[itemKey];
        if (!item) return '';

        const tagMarkup = (item.tags || []).map((tag) => {
            return `<span class="tag ${escapeHtml(tag.className || '')}">${escapeHtml(tag.label)}</span>`;
        }).join('');

        return `
            <div class="menu-item">
                <div class="menu-item-info">
                    <div class="veg-badge ${escapeHtml(item.type)}"><span></span></div>
                    <h5>${escapeHtml(item.name)}</h5>
                    <span class="menu-item-price">${formatCurrency(item.price)}</span>
                    <p class="menu-item-desc">${escapeHtml(item.description || item.note)}</p>
                    ${tagMarkup ? `<div class="menu-item-tags">${tagMarkup}</div>` : ''}
                </div>
                <div class="menu-item-action">
                    <div class="menu-item-img">${escapeHtml(item.emoji)}</div>
                    <button class="add-btn" data-item-key="${escapeHtml(itemKey)}" onclick="addToCart(this)" aria-label="Add ${escapeHtml(item.name)} to cart">ADD</button>
                </div>
            </div>
        `;
    }

    function renderRestaurant() {
        const restaurant = getCurrentRestaurant();
        const menuKeys = state.restaurantVegOnly
            ? restaurant.menu.filter((itemKey) => menuCatalog[itemKey]?.type === 'veg')
            : restaurant.menu;

        const banner = $('#restaurant-banner');
        const emoji = $('#restaurant-emoji');
        const name = $('#restaurant-name');
        const cuisine = $('#restaurant-cuisine');
        const address = $('#restaurant-address');
        const rating = $('#restaurant-rating');
        const ratingLabel = $('#restaurant-rating-label');
        const deliveryTime = $('#restaurant-delivery-time');
        const forTwo = $('#restaurant-for-two');
        const offer = $('#restaurant-offer');
        const menuTitle = $('#restaurant-menu-title');
        const itemCount = $('#restaurant-item-count');
        const menuList = $('#restaurant-menu-list');
        const vegToggle = $('#restaurant-screen #veg-toggle');

        if (banner) banner.style.background = restaurant.banner;
        if (emoji) emoji.textContent = restaurant.emoji;
        if (name) name.textContent = restaurant.name;
        if (cuisine) cuisine.textContent = restaurant.cuisine;
        if (address) address.textContent = restaurant.address;
        if (rating) rating.innerHTML = `<i class="fas fa-star"></i> ${escapeHtml(restaurant.rating)}`;
        if (ratingLabel) ratingLabel.textContent = restaurant.ratingLabel;
        if (deliveryTime) deliveryTime.textContent = restaurant.deliveryTime;
        if (forTwo) forTwo.textContent = restaurant.forTwo;
        if (offer) offer.textContent = restaurant.offer;
        if (menuTitle) menuTitle.textContent = state.restaurantVegOnly ? 'Veg Picks' : restaurant.menuTitle;
        if (itemCount) itemCount.textContent = `(${menuKeys.length} items)`;
        if (menuList) {
            menuList.innerHTML = menuKeys.map(buildRestaurantMenuItem).join('');
        }
        if (vegToggle) {
            vegToggle.checked = state.restaurantVegOnly;
        }

        syncAddButtons();
    }

    function renderOrderExperience() {
        const restaurant = getCurrentRestaurant();
        const entries = Object.entries(state.cartItems).filter(([, quantity]) => quantity > 0);
        const trackingOrderItems = $('#tracking-order-items');
        const confirmRestaurantName = $('#confirm-restaurant-name');
        const confirmEta = $('#confirm-eta');
        const trackingRestaurantLabel = $('#tracking-restaurant-label');
        const trackingHomeLabel = $('#tracking-home-label');
        const trackingMapNote = $('#tracking-map-note');
        const trackingEta = $('#tracking-eta-minutes');
        const progressFill = $('#tracking-progress-fill');

        if (confirmRestaurantName) confirmRestaurantName.textContent = restaurant.name;
        if (confirmEta) confirmEta.textContent = restaurant.etaText;
        if (trackingRestaurantLabel) trackingRestaurantLabel.textContent = restaurant.name;
        if (trackingHomeLabel) trackingHomeLabel.textContent = getSelectedAddressLabel();
        if (trackingMapNote) trackingMapNote.textContent = restaurant.mapNote;
        if (trackingEta) trackingEta.textContent = restaurant.etaMinutes;
        if (progressFill) progressFill.style.width = `${restaurant.progress}%`;

        if (trackingOrderItems) {
            trackingOrderItems.innerHTML = entries.length
                ? entries.map(([key, quantity]) => {
                    const item = menuCatalog[key];
                    if (!item) return '';
                    return `
                        <div class="tracking-item">
                            <span>${quantity}x ${escapeHtml(item.name)}</span>
                            <span>${formatCurrency(item.price * quantity)}</span>
                        </div>
                    `;
                }).join('')
                : `
                    <div class="tracking-item">
                        <span>No active items yet</span>
                        <span>${formatCurrency(0)}</span>
                    </div>
                `;
        }
    }

    function openRestaurant(keyOrSource) {
        state.selectedRestaurant = restaurantCatalog[keyOrSource] ? keyOrSource : resolveRestaurantKey(keyOrSource);
        state.restaurantVegOnly = false;
        renderRestaurant();
        renderOrderExperience();
        showScreen('restaurant-screen');
    }

    function syncAddButtons() {
        $$('.add-btn[data-item-key]').forEach((btn) => {
            const key = btn.dataset.itemKey;
            const quantity = state.cartItems[key] || 0;
            btn.classList.toggle('added', quantity > 0);
            btn.textContent = quantity > 0 ? `Added ×${quantity}` : 'ADD';
        });
    }

    function renderCart() {
        const cartList = $('#cart-items-list');
        const entries = Object.entries(state.cartItems).filter(([, quantity]) => quantity > 0);

        if (cartList) {
            if (!entries.length) {
                cartList.innerHTML = `
                    <div class="cart-empty-state">
                        <div class="cart-empty-icon">🛒</div>
                        <h4>Your cart is empty</h4>
                        <p>Add a few favourites and the totals will update here instantly.</p>
                    </div>
                `;
            } else {
                cartList.innerHTML = entries.map(([key, quantity]) => {
                    const item = menuCatalog[key];
                    if (!item) return '';
                    return `
                        <div class="cart-item" data-item-key="${key}">
                            <div class="cart-item-info">
                                <div class="veg-badge ${item.type}"><span></span></div>
                                <div>
                                    <h5>${escapeHtml(item.name)}</h5>
                                    <p class="cart-item-customize">${escapeHtml(item.note)}</p>
                                    <span class="cart-item-price">${formatCurrency(item.price * quantity)}</span>
                                </div>
                            </div>
                            <div class="qty-control">
                                <button type="button" class="qty-btn minus" onclick="decreaseQty(this)" aria-label="Decrease quantity">−</button>
                                <span class="qty-value">${quantity}</span>
                                <button type="button" class="qty-btn plus" onclick="increaseQty(this)" aria-label="Increase quantity">+</button>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }

        const hasItems = entries.length > 0;
        const itemTotal = getItemTotal();
        const grandTotal = getGrandTotal();
        const discountAmount = hasItems ? getDiscountAmount() : 0;

        const itemTotalNode = $('#bill-item-total');
        const deliveryNode = $('#bill-delivery-fee');
        const platformNode = $('#bill-platform-fee');
        const gstNode = $('#bill-gst');
        const discountRow = $('#bill-discount-row');
        const discountLabel = $('#bill-discount-label');
        const discountValue = $('#bill-discount-value');
        const grandTotalNode = $('#bill-grand-total');
        const paymentAmountNode = $('#payment-amount');
        const cartSliderTotal = $('#cart-slider-total');
        const paymentSliderTotal = $('#payment-slider-total');
        const couponApplied = $('#coupon-applied');
        const couponAppliedText = $('#coupon-applied-text');
        const savingsBanner = $('#savings-banner');
        const savingsText = $('#savings-text');
        const couponInput = $('#cart-screen .coupon-input');

        if (itemTotalNode) itemTotalNode.textContent = formatCurrency(itemTotal);
        if (deliveryNode) deliveryNode.textContent = formatCurrency(state.deliveryFee);
        if (platformNode) platformNode.textContent = formatCurrency(state.platformFee);
        if (gstNode) gstNode.textContent = formatCurrency(state.gstCharge);
        if (grandTotalNode) grandTotalNode.textContent = formatCurrency(grandTotal);
        if (paymentAmountNode) paymentAmountNode.textContent = formatCurrency(grandTotal);
        if (cartSliderTotal) cartSliderTotal.textContent = formatCurrency(grandTotal);
        if (paymentSliderTotal) paymentSliderTotal.textContent = formatCurrency(grandTotal);
        $$('.dynamic-grand-total').forEach((node) => {
            node.textContent = formatCurrency(grandTotal);
        });

        if (discountRow) discountRow.style.display = state.appliedCoupon && hasItems ? 'flex' : 'none';
        if (discountLabel) discountLabel.textContent = `Discount (${state.appliedCoupon || 'None'})`;
        if (discountValue) discountValue.textContent = `-${formatCurrency(discountAmount)}`;
        if (couponApplied) couponApplied.style.display = state.appliedCoupon && hasItems ? 'flex' : 'none';
        if (couponAppliedText && state.appliedCoupon && hasItems) {
            couponAppliedText.textContent = `${state.appliedCoupon} applied! You saved ${formatCurrency(discountAmount)}`;
        }
        if (couponInput) {
            couponInput.value = state.appliedCoupon || '';
        }
        if (savingsBanner) savingsBanner.style.display = discountAmount > 0 ? 'flex' : 'none';
        if (savingsText) {
            savingsText.textContent = `You're saving ${formatCurrency(discountAmount)} on this order!`;
        }

        syncAddButtons();
        syncCartCount();
        renderOrderExperience();
    }

    function updateCartItem(key, delta) {
        if (!menuCatalog[key]) return;
        const nextValue = (state.cartItems[key] || 0) + delta;
        if (nextValue <= 0) {
            delete state.cartItems[key];
        } else {
            state.cartItems[key] = nextValue;
        }
        renderCart();
    }

    function syncCartCount() {
        state.cartCount = getCartItemCount();

        $$('.cart-badge').forEach((badge) => {
            badge.textContent = state.cartCount;
        });

        $$('.floating-cart-count').forEach((label) => {
            label.textContent = `${state.cartCount} ${state.cartCount === 1 ? 'item' : 'items'}`;
        });

        $$('.floating-cart-total').forEach((label) => {
            label.textContent = formatCurrency(getItemTotal());
        });

        $$('.floating-cart-bar').forEach((bar) => {
            bar.classList.toggle('is-empty', state.cartCount === 0);
        });

        $$('.slide-action').forEach((slider) => {
            slider.classList.toggle('is-disabled', state.cartCount === 0);
        });
    }

    function updateNavigationState(screenId) {
        $$('.bottom-nav .nav-item').forEach((item) => {
            const label = $('span', item);
            const isActive = Boolean(label && navLabelMap[label.textContent] === screenId);
            item.classList.toggle('active', isActive);
            if (item.getAttribute('role') === 'tab') {
                item.setAttribute('aria-selected', isActive ? 'true' : 'false');
            }
        });

        $$('.shortcut-item[data-target]').forEach((button) => {
            button.classList.toggle('active', button.dataset.target === screenId);
        });

        syncCartCount();
    }

    // ---- Screen Navigation ----
    function showScreen(id, options = {}) {
        const { resetHistory = false } = options;

        const target = document.getElementById(id);
        if (!target) {
            console.warn(`Screen not found: ${id}`);
            showToast('That screen is not available right now');
            return;
        }

        if (resetHistory) {
            state.history = [];
        } else if (state.currentScreen && state.currentScreen !== id) {
            state.history.push(state.currentScreen);
        }

        if (id === 'restaurant-screen') {
            renderRestaurant();
        }
        if (id === 'confirmation-screen' || id === 'tracking-screen') {
            renderOrderExperience();
        }

        $$('.screen').forEach(s => s.classList.remove('active'));
        // Reset animation by forcing reflow before adding class
        void target.offsetWidth;
        target.classList.add('active');
        state.currentScreen = id;
        target.scrollTop = 0;
        updateNavigationState(id);
    }

    function goBack() {
        const prev = state.history.pop();
        if (prev) {
            const target = document.getElementById(prev);
            if (target) {
                if (prev === 'restaurant-screen') {
                    renderRestaurant();
                }
                if (prev === 'confirmation-screen' || prev === 'tracking-screen') {
                    renderOrderExperience();
                }
                $$('.screen').forEach(s => s.classList.remove('active'));
                // Reset animation by forcing reflow before adding class
                void target.offsetWidth;
                target.classList.add('active');
                state.currentScreen = prev;
                updateNavigationState(prev);
            }
        }
    }

    // ---- Splash ----
    function initSplash() {
        // Splash actions are handled by inline navigation in the HTML.
    }

    // ---- Onboarding ----
    function initOnboarding() {
        const slides = $$('#onboarding-screen .onboarding-slide');
        const dots = $$('#onboarding-screen .dot');
        const progressFill = $('#onboarding-screen .onboarding-progress-fill');
        const nextBtn = $('#onboarding-screen .onb-next-btn');
        const skipBtn = $('#onboarding-screen .skip-btn');
        const stepLabel = $('#onboarding-step-label');

        function updateSlide() {
            slides.forEach((s, i) => s.classList.toggle('active', i === state.onboardingSlide));
            dots.forEach((d, i) => d.classList.toggle('active', i === state.onboardingSlide));
            if (progressFill) {
                progressFill.style.width = ((state.onboardingSlide + 1) / slides.length * 100) + '%';
            }
            if (stepLabel) {
                stepLabel.textContent = `Step ${state.onboardingSlide + 1} of ${slides.length}`;
            }
            if (nextBtn) {
                nextBtn.innerHTML = state.onboardingSlide === slides.length - 1
                    ? 'Get Started <span class="material-symbols-outlined">arrow_forward</span>'
                    : 'Next <span class="material-symbols-outlined">arrow_forward</span>';
            }
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (state.onboardingSlide < slides.length - 1) {
                    state.onboardingSlide++;
                    updateSlide();
                } else {
                    showScreen('login-screen');
                }
            });
        }

        if (skipBtn) skipBtn.addEventListener('click', () => showScreen('login-screen'));

        dots.forEach((d, i) => d.addEventListener('click', () => {
            state.onboardingSlide = i;
            updateSlide();
        }));

        updateSlide();
    }

    // ---- Login ----
    function initLogin() {
        const phoneInput = $('#login-screen #phone-input');
        const sendOtpBtn = $('#login-screen .login-btn');
        const otpSection = $('#login-screen .otp-section');
        const otpBoxes = $$('#login-screen .otp-box');
        if (sendOtpBtn) {
            sendOtpBtn.addEventListener('click', () => {
                if (phoneInput && phoneInput.value.length >= 10) {
                    if (otpSection) {
                        otpSection.style.display = 'block';
                        if (otpBoxes[0]) otpBoxes[0].focus();
                    }
                    showToast('OTP sent successfully!');
                }
            });
        }

        // Auto-advance OTP boxes
        otpBoxes.forEach((box, i) => {
            box.addEventListener('input', () => {
                if (box.value && i < otpBoxes.length - 1) {
                    otpBoxes[i + 1].focus();
                }
                // If all filled, go to home
                if (otpBoxes.every(b => b.value)) {
                    setTimeout(() => showScreen('home-screen'), 400);
                }
            });
            box.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !box.value && i > 0) {
                    otpBoxes[i - 1].focus();
                }
            });
        });
    }

    // ---- Home Screen ----
    function initHome() {
        // Banner carousel
        const track = $('#home-screen .banner-track');
        const bDots = $$('#home-screen .b-dot');

        if (track && bDots.length) {
            const scrollBanner = () => {
                const cards = $$('.banner-card', track);
                if (!cards.length) return;
                state.bannerIndex = (state.bannerIndex + 1) % cards.length;
                track.scrollTo({
                    left: cards[state.bannerIndex].offsetLeft - track.offsetLeft,
                    behavior: 'smooth'
                });
                bDots.forEach((d, i) => d.classList.toggle('active', i === state.bannerIndex));
            };
            setInterval(scrollBanner, 4000);

            bDots.forEach((d, i) => d.addEventListener('click', () => {
                state.bannerIndex = i;
                const cards = $$('.banner-card', track);
                if (cards[i]) {
                    track.scrollTo({
                        left: cards[i].offsetLeft - track.offsetLeft,
                        behavior: 'smooth'
                    });
                }
                bDots.forEach((bd, j) => bd.classList.toggle('active', j === i));
            }));
        }

        // Notification bell
        const notifBtn = $('#home-screen .icon-btn[aria-label="Notifications"]');
        if (notifBtn) notifBtn.addEventListener('click', () => showScreen('notifications-screen'));

        // Search bar
        const searchBar = $('#home-screen .search-bar-home');
        if (searchBar) searchBar.addEventListener('click', () => showScreen('search-screen'));

        // Restaurant cards
        $$('#home-screen .restaurant-card').forEach(card => {
            card.addEventListener('click', () => openRestaurant(card.textContent));
        });

        // Food cards
        $$('#home-screen .food-card').forEach(card => {
            card.addEventListener('click', () => openRestaurant(card.textContent));
        });

        // Category items
        $$('#home-screen .category-item').forEach(item => {
            item.addEventListener('click', () => showScreen('search-screen'));
        });

        // Reorder buttons
        $$('#home-screen .reorder-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                showToast('Item added to cart!');
            });
        });
    }

    // ---- Search Screen ----
    function initSearch() {
        // Filter pills
        $$('#search-screen .filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                $$('#search-screen .filter-pill').forEach(p => p.classList.remove('active'));
                pill.classList.toggle('active');
            });
        });

        // Voice search
        const voiceBtn = $('#search-screen .search-voice-btn');
        if (voiceBtn) voiceBtn.addEventListener('click', () => showToast('Voice search activated'));

        // Clear recent
        const clearBtn = $('#search-screen .clear-btn');
        if (clearBtn) clearBtn.addEventListener('click', () => showToast('Recent searches cleared'));

        // Trending chips
        $$('#search-screen .trending-chip').forEach(chip => {
            chip.addEventListener('click', () => openRestaurant(chip.textContent));
        });

        $$('#search-screen .recent-item, #search-screen .cuisine-item').forEach(item => {
            item.addEventListener('click', () => openRestaurant(item.textContent));
        });
    }

    // ---- Restaurant Screen ----
    function initRestaurant() {
        // Menu tabs
        $$('#restaurant-screen .menu-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                $$('#restaurant-screen .menu-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            });
        });

        // Add buttons and floating cart navigation are handled by inline HTML bindings.

        // Veg toggle
        const vegToggle = $('#restaurant-screen #veg-toggle');
        if (vegToggle) {
            vegToggle.addEventListener('change', () => {
                state.restaurantVegOnly = vegToggle.checked;
                renderRestaurant();
                showToast(vegToggle.checked ? 'Showing veg only' : 'Showing all items');
            });
        }

        renderRestaurant();
    }

    // ---- Customize Screen ----
    function initCustomize() {
        // Option items
        $$('#customize-screen .option-item').forEach(opt => {
            opt.addEventListener('click', () => {
                const input = $('input', opt);
                if (input && input.type === 'radio') {
                    $$('.option-item', opt.closest('.option-group')).forEach(o => o.classList.remove('active'));
                    opt.classList.add('active');
                    input.checked = true;
                } else {
                    opt.classList.toggle('active');
                    if (input) input.checked = !input.checked;
                }
            });
        });

        // Char counter
        const instructions = $('#customize-screen .special-instructions');
        const charCount = $('#customize-screen .char-count');
        if (instructions && charCount) {
            instructions.addEventListener('input', () => {
                charCount.textContent = instructions.value.length + '/200';
            });
        }

        // Close modal and add-to-cart are handled by inline HTML bindings.
    }

    // ---- Cart Screen ----
    function initCart() {
        const removeCouponBtn = $('#cart-screen .remove-coupon');
        if (removeCouponBtn) {
            removeCouponBtn.addEventListener('click', () => {
                state.appliedCoupon = '';
                state.discountValue = 0;
                renderCart();
                showToast('Coupon removed');
            });
        }
    }

    // ---- Payment Screen ----
    function initPayment() {
        // Payment methods
        $$('#payment-screen .payment-method').forEach(method => {
            method.addEventListener('click', () => {
                $$('#payment-screen .payment-method').forEach(m => m.classList.remove('selected'));
                method.classList.add('selected');
            });
        });

        // Pay button navigation is handled by inline HTML binding.
    }

    // ---- Confirmation Screen ----
    function initConfirmation() {
        renderOrderExperience();
    }

    // ---- Tracking Screen ----
    function initTracking() {
        renderOrderExperience();
    }

    // ---- Orders Screen ----
    function initOrders() {
        // Order tab switching is handled by inline HTML binding.

        // Track buttons
        $$('#orders-screen .track-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                showScreen('tracking-screen');
            });
        });

        // Reorder buttons
        $$('#orders-screen .reorder-btn-sm').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                showToast('Items added to cart!');
            });
        });
    }

    // ---- Rating Screen ----
    function initRating() {
        // Star ratings
        $$('#rating-screen .star-rating').forEach(ratingGroup => {
            const stars = $$('.star', ratingGroup);
            stars.forEach((star, i) => {
                star.addEventListener('click', () => {
                    stars.forEach((s, j) => s.classList.toggle('active', j <= i));
                });
            });
        });

        // Feedback tags
        $$('#rating-screen .feedback-tag').forEach(tag => {
            tag.addEventListener('click', () => tag.classList.toggle('active'));
        });

        // Submit
        const submitBtn = $('#rating-screen .submit-rating-btn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                showToast('Thank you for your feedback!');
                goBack();
            });
        }
    }

    // ---- Profile Screen ----
    function initProfile() {
        // Profile menu items navigation
        const menuMap = {
            'My Orders': 'orders-screen',
            'Saved Addresses': 'address-screen',
            'Favorites': 'favorites-screen',
            'Notifications': 'notifications-screen',
            'Help & Support': 'help-screen',
            'Accessibility': 'accessibility-screen'
        };

        $$('#profile-screen .profile-menu-item').forEach(item => {
            const label = $('span', item);
            if (label && menuMap[label.textContent]) {
                item.addEventListener('click', () => showScreen(menuMap[label.textContent]));
            }
        });

        // Logout
        const logoutBtn = $('#profile-screen .logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => showConfirm(
                'Log Out?',
                'Are you sure you want to log out of your account?',
                () => {
                    state.history = [];
                    showScreen('splash-screen');
                }
            ));
        }

        // Dark mode toggle
        const darkToggle = $('#profile-screen #dark-mode-toggle');
        if (darkToggle) {
            const darkRow = darkToggle.closest('.profile-menu-item');

            darkToggle.addEventListener('click', (event) => {
                event.stopPropagation();
            });

            darkToggle.addEventListener('change', () => {
                state.preferences.darkMode = darkToggle.checked;
                applyPreferences();
                showToast(darkToggle.checked ? 'Dark mode enabled' : 'Dark mode disabled');
            });

            if (darkRow) {
                darkRow.addEventListener('click', () => {
                    state.preferences.darkMode = !state.preferences.darkMode;
                    applyPreferences();
                    showToast(state.preferences.darkMode ? 'Dark mode enabled' : 'Dark mode disabled');
                });
            }
        }
    }

    // ---- Help Screen ----
    function initHelp() {
        // FAQ items are handled by the inline toggleFaq binding.
    }

    // ---- Notifications Screen ----
    function initNotifications() {
        // Mark all read
        const markAllBtn = $('#notifications-screen .mark-all-read');
        if (markAllBtn) {
            markAllBtn.addEventListener('click', () => {
                $$('#notifications-screen .notification-item.unread').forEach(item => {
                    item.classList.remove('unread');
                    const dot = $('.notif-dot', item);
                    if (dot) dot.style.display = 'none';
                });
                showToast('All notifications marked as read');
            });
        }
    }

    // ---- Addresses Screen ----
    function initAddresses() {
        // Select address
        $$('#address-screen .address-card-full').forEach(card => {
            card.addEventListener('click', () => {
                $$('#address-screen .address-card-full').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                renderOrderExperience();
                showToast('Address selected');
            });
        });

        // Use current location
        const currentLocBtn = $('#address-screen .use-current-location');
        if (currentLocBtn) {
            currentLocBtn.addEventListener('click', () => showToast('Detecting your location...'));
        }

        // Add address
        const addBtn = $('#address-screen .add-address-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => showToast('Add address form would open'));
        }
    }

    // ---- Favorites Screen ----
    function initFavorites() {
        $$('#favorites-screen .favorite-card').forEach(card => {
            card.addEventListener('click', () => openRestaurant(card.textContent));
        });

        // Remove favorite
        $$('#favorites-screen .fav-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = btn.closest('.favorite-card');
                if (card) {
                    card.style.transition = 'all 0.3s ease';
                    card.style.opacity = '0';
                    card.style.transform = 'translateX(100px)';
                    setTimeout(() => card.remove(), 300);
                    showToast('Removed from favorites');
                }
            });
        });
    }

    // ---- Accessibility Screen ----
    function initAccessibility() {
        // Text size slider
        const slider = $('#text-size-range');
        if (slider) {
            slider.addEventListener('input', () => {
                state.preferences.textSize = parseInt(slider.value, 10);
                applyPreferences();
            });
        }

        const toggleMap = [
            ['high-contrast-toggle', 'highContrast', 'High contrast updated'],
            ['color-blind-toggle', 'colorBlindMode', 'Color blind mode updated'],
            ['large-targets-toggle', 'largeTargets', 'Touch target size updated'],
            ['screen-reader-toggle', 'screenReaderSupport', 'Screen reader support updated'],
            ['reduce-motion-toggle', 'reduceMotion', 'Animation preference updated']
        ];

        toggleMap.forEach(([id, preferenceKey, message]) => {
            const input = document.getElementById(id);
            if (!input) return;
            input.addEventListener('change', () => {
                state.preferences[preferenceKey] = input.checked;
                applyPreferences();
                showToast(message);
            });
        });

        applyPreferences();
    }

    // ---- Bottom Navigation ----
    function initBottomNav() {
        updateNavigationState(state.currentScreen);
    }

    // ---- Screen Jump Panel ----
    function initScreenJumps() {
        $$('.shortcut-item[data-target]').forEach((button) => {
            button.addEventListener('click', () => {
                showScreen(button.dataset.target, { resetHistory: true });
            });
        });
    }

    // ---- Slide Actions ----
    function initSlideActions() {
        $$('.slide-action').forEach((slider) => {
            const thumb = $('.slide-thumb', slider);
            const track = $('.slide-track', slider);
            if (!thumb || !track) return;

            let startX = 0;
            let currentX = 0;
            let maxX = 0;
            let dragging = false;

            const reset = () => {
                dragging = false;
                currentX = 0;
                slider.classList.remove('dragging', 'is-complete');
                thumb.style.transition = 'transform 0.25s ease';
                thumb.style.transform = 'translateX(0px)';
                window.setTimeout(() => {
                    thumb.style.transition = '';
                }, 250);
            };

            const complete = () => {
                dragging = false;
                slider.classList.remove('dragging');
                slider.classList.add('is-complete');
                thumb.style.transition = 'transform 0.18s ease';
                thumb.style.transform = `translateX(${maxX}px)`;

                window.setTimeout(() => {
                    const target = slider.dataset.target;
                    reset();
                    if (target) {
                        showScreen(target);
                    }
                }, 220);
            };

            thumb.addEventListener('pointerdown', (event) => {
                if (slider.classList.contains('is-disabled')) {
                    showToast('Add at least one item first');
                    return;
                }

                dragging = true;
                startX = event.clientX - currentX;
                maxX = Math.max(0, track.clientWidth - thumb.clientWidth - 10);
                thumb.style.transition = 'none';
                slider.classList.add('dragging');
                thumb.setPointerCapture?.(event.pointerId);
                event.preventDefault();
            });

            thumb.addEventListener('pointermove', (event) => {
                if (!dragging) return;
                currentX = Math.max(0, Math.min(event.clientX - startX, maxX));
                thumb.style.transform = `translateX(${currentX}px)`;
            });

            const finishDrag = () => {
                if (!dragging) return;
                if (currentX >= maxX * 0.72) {
                    complete();
                } else {
                    reset();
                }
            };

            thumb.addEventListener('pointerup', finishDrag);
            thumb.addEventListener('pointercancel', reset);

            slider.addEventListener('keydown', (event) => {
                if (slider.classList.contains('is-disabled')) return;
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    maxX = Math.max(0, track.clientWidth - thumb.clientWidth - 10);
                    complete();
                }
            });
        });
    }

    // ---- Keyboard Shortcuts ----
    function initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Only when not typing in input
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

            const key = e.key.length === 1 ? e.key.toUpperCase() : e.key.toUpperCase();
            const targetScreen = screenJumpMap[key];

            if (targetScreen) {
                e.preventDefault();
                showScreen(targetScreen, { resetHistory: true });
                return;
            }

            switch(key) {
                case '?':
                    showToast('Shortcuts: 1-0, Q-W-E-R-T-Y-U-I-O, Esc');
                    break;
                case 'ESCAPE':
                    goBack();
                    break;
            }
        });
    }

    // ---- Toast System ----
    function showToast(message) {
        // Remove existing toast
        const existing = document.querySelector('.toast.show');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check toast-icon"></i>${escapeHtml(message)}`;

        const phoneScreen = document.querySelector('.phone-screen');
        if (phoneScreen) {
            phoneScreen.appendChild(toast);
            requestAnimationFrame(() => {
                toast.classList.add('show');
            });
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, 2500);
        }
    }

    // ---- Confirm Dialog ----
    function showConfirm(title, message, onConfirm) {
        const phoneScreen = document.querySelector('.phone-screen');
        if (!phoneScreen) return;

        const dialog = document.createElement('div');
        dialog.className = 'confirm-dialog';
        dialog.innerHTML = `
            <div class="confirm-overlay"></div>
            <div class="confirm-modal">
                <div class="confirm-icon">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                </div>
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(message)}</p>
                <div class="confirm-actions">
                    <button class="confirm-cancel">Cancel</button>
                    <button class="confirm-ok">Yes, Continue</button>
                </div>
            </div>
        `;

        phoneScreen.appendChild(dialog);

        dialog.querySelector('.confirm-cancel').addEventListener('click', () => dialog.remove());
        dialog.querySelector('.confirm-overlay').addEventListener('click', () => dialog.remove());
        dialog.querySelector('.confirm-ok').addEventListener('click', () => {
            dialog.remove();
            if (onConfirm) onConfirm();
        });
    }

    // ---- Tooltip ----
    function initTooltips() {
        // Close tooltip overlay
        const tooltipOverlay = document.querySelector('.tooltip-overlay');
        if (tooltipOverlay) {
            const closeBtn = tooltipOverlay.querySelector('.tooltip-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    tooltipOverlay.style.display = 'none';
                });
            }
        }
    }

    // ---- Utility ----
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // ---- Initialize All ----
    function init() {
        initSplash();
        initOnboarding();
        initLogin();
        initHome();
        initSearch();
        initRestaurant();
        initCustomize();
        initCart();
        initPayment();
        initConfirmation();
        initTracking();
        initOrders();
        initRating();
        initProfile();
        initHelp();
        initNotifications();
        initAddresses();
        initFavorites();
        initAccessibility();
        initBottomNav();
        initScreenJumps();
        initSlideActions();
        initKeyboardShortcuts();
        initTooltips();
        applyPreferences();
        renderCart();
        renderRestaurant();
        renderOrderExperience();

        // Show splash screen initially
        showScreen('splash-screen');
    }

    // ---- Expose navigation globally for inline onclick handlers ----
    window.navigateTo = function(id) {
        showScreen(id);
    };
    window.goBack = goBack;
    window.showToast = showToast;
    window.showConfirm = showConfirm;
    window.openRestaurant = openRestaurant;

    // ---- Expose inline-called functions globally ----
    window.handleLogin = function() {
        const phoneInput = $('#login-screen #phone-input');
        const otpSection = $('#login-screen #otp-section');
        const otpBoxes = $$('#login-screen .otp-box');
        if (phoneInput && phoneInput.value.length >= 10) {
            if (otpSection) {
                otpSection.style.display = 'block';
                if (otpBoxes[0]) otpBoxes[0].focus();
            }
            showToast('OTP sent successfully!');
        } else {
            showToast('Please enter a valid 10-digit number');
        }
    };
    window.togglePassword = function() {
        const pw = document.getElementById('password-input');
        const eye = document.getElementById('password-eye');
        if (pw) {
            const show = pw.type === 'password';
            pw.type = show ? 'text' : 'password';
            if (eye) eye.className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
        }
    };
    window.toggleFavorite = function(btn) {
        btn.classList.toggle('active');
        showToast(btn.classList.contains('active') ? 'Added to favorites' : 'Removed from favorites');
    };
    window.addToCart = function(btn) {
        const key = btn?.dataset?.itemKey;
        if (!key || !menuCatalog[key]) return;
        updateCartItem(key, 1);
        showToast(`${menuCatalog[key].name} added to cart`);
    };
    window.addCustomizedItem = function() {
        updateCartItem('margherita', 1);
        showToast('Customized pizza added to cart');
        showScreen('restaurant-screen');
    };
    window.confirmClearCart = function() {
        showConfirm('Clear Cart?', 'Are you sure you want to remove all items?', function() {
            state.cartItems = {};
            state.appliedCoupon = '';
            state.discountValue = 0;
            renderCart();
            showToast('Cart cleared');
        });
    };
    window.decreaseQty = function(btn) {
        const key = btn.closest('.cart-item')?.dataset?.itemKey;
        if (!key) return;
        updateCartItem(key, -1);
    };
    window.increaseQty = function(btn) {
        const key = btn.closest('.cart-item')?.dataset?.itemKey;
        if (!key) return;
        updateCartItem(key, 1);
    };
    window.applyCoupon = function() {
        const input = $('#cart-screen .coupon-input');
        const code = input?.value?.trim().toUpperCase();
        if (!code) {
            showToast('Please enter a coupon code');
            return;
        }

        state.appliedCoupon = code;
        state.discountValue = couponMap[code] || 25;
        renderCart();
        showToast(`${code} applied successfully`);
    };
    window.toggleChip = function(chip) {
        chip.classList.toggle('active');
    };
    window.showCancelConfirm = function() {
        showConfirm('Cancel Order?', 'Your order is being prepared. Are you sure?', function() {
            showToast('Order cancelled');
            showScreen('home-screen');
        });
    };
    window.toggleFaq = function(item) {
        const wasOpen = item.classList.contains('open');
        $$('#help-screen .faq-item').forEach((faqItem) => faqItem.classList.remove('open'));
        if (!wasOpen) {
            item.classList.add('open');
        }
    };
    window.hideTooltip = function() {
        const tooltip = document.getElementById('tooltip-overlay');
        if (tooltip) {
            tooltip.style.display = 'none';
        }
    };
    window.hideConfirmDialog = function() {
        const confirmDialog = document.getElementById('confirm-dialog');
        if (confirmDialog) {
            confirmDialog.style.display = 'none';
        }
    };
    window.toggleDarkMode = function() {
        state.preferences.darkMode = !state.preferences.darkMode;
        applyPreferences();
    };
    window.switchOrderTab = function(tab, target) {
        $$('#orders-screen .order-tab').forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        $$('#orders-screen .order-list').forEach(function(list) {
            list.classList.toggle('hidden', list.id !== target + '-orders');
        });
    };

    // ---- DOM Ready ----
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
