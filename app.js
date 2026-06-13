// ==========================================================================
// ZARI & CO. // Premium Indian Heritage Boutique Engine (app.js)
// ==========================================================================

// Global state tracking
const state = {
    currentScreen: 'catalog',
    catalog: [], // Dynamic 140 items database
    filteredCatalog: [], // Cached filtered list for pagination
    page: 1,
    pageSize: 20,
    filters: {
        gender: 'all',
        categories: [], // Selected category names
        fabrics: [], // Selected fabric names
        crafts: [], // Selected craft names
        maxPrice: 15000,
        selectedSize: null,
        searchQuery: ''
    },
    sortBy: 'featured',
    cart: [],
    wishlist: [],
    quiz: {
        step: 1,
        selections: {
            occasion: null,
            fit: null,
            color: null
        },
        matchedLook: []
    },
    checkout: {
        shipping: {},
        payment: {}
    }
};

// ==========================================================================
// 1. High-Performance Catalog Generation Engine (Step 1)
// ==========================================================================

// Realistic Unsplash fashion photography assets for modern Pinterest Indian aesthetics
const HERITAGE_IMAGES = {
    'Royal Silks': [
        { img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop' },
        { img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop' }
    ],
    'Chikankari': [
        { img: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop' },
        { img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop' }
    ],
    'Contemporary Fusion': [
        { img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=600&auto=format&fit=crop' },
        { img: 'https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop' }
    ],
    'Hand-Block Prints': [
        { img: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=600&auto=format&fit=crop' },
        { img: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=600&auto=format&fit=crop' }
    ],
    'Heritage Accessories': [
        { img: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=600&auto=format&fit=crop' },
        { img: 'https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=600&auto=format&fit=crop', hover: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=600&auto=format&fit=crop' }
    ]
};

// Programmatically generate exactly 140 unique heritage fashion items (60 men, 80 women)
function generateExpandedDesiCatalog() {
    const catalog = [];
    
    // Core structural labels
    const collections = ['Royal Silks', 'Chikankari', 'Contemporary Fusion', 'Hand-Block Prints', 'Heritage Accessories'];
    const fabrics = ['Silk', 'Linen', 'Organic Cotton', 'Georgette'];
    const crafts = ['Chikankari', 'Block Print', 'Ajrakh', 'Zardozi'];
    const sizes = ['S', 'M', 'L', 'XL'];
    const colors = ['Terracotta', 'Sage Green', 'Marigold', 'Ivory', 'Blush Pink', 'Charcoal', 'Lavender', 'Mint Green', 'Peach', 'Warm Ochre'];

    const menTemplates = [
        "Oversized Pastel Jacquard Nehru Jacket",
        "Linen Bandhgala Sherwani in Soft Terracotta",
        "Mint Sage Indo-Western Open-Front Kurta Set",
        "Ivory Cotton Silk Draped Tunic",
        "Minimalist Pleated Dhoti-Trouser Sets",
        "Modern Earth-Tone Festival Kurtas"
    ];

    const womenTemplates = [
        "Sage Lavender Chikankari Anarkali Gown",
        "Mint Green Mukaish Work Georgette Kurta",
        "Blush Pink Organza Saree Set",
        "Terracotta Hand-Block Printed Fusion Co-ord",
        "Ivory Silk Tiered Heritage Maxi",
        "Contemporary Pastel Kurtis"
    ];

    const occasionProfiles = ['festive', 'sangeet', 'casual', 'office'];
    const fitProfiles = ['slim', 'regular', 'oversized'];
    const colorProfiles = ['neutrals', 'earthy', 'monochrome'];

    // Generate 60 Men's designs (IDs: men-1 to men-60)
    for (let i = 1; i <= 60; i++) {
        const template = menTemplates[(i - 1) % menTemplates.length];
        const color = colors[i % colors.length];
        const name = `${color} ${template}`;
        const collection = collections[i % collections.length];
        const fabric = fabrics[i % fabrics.length];
        const craft = crafts[i % crafts.length];
        
        // Price in INR: ₹1,499 - ₹12,999
        const price = 1499 + Math.floor(((i * 233) % 11500) / 100) * 100 + 99; // ends in 99
        const rating = Math.round((4.1 + (i * 0.017) % 0.8) * 10) / 10;

        const imageList = HERITAGE_IMAGES[collection] || HERITAGE_IMAGES['Royal Silks'];
        const imgIndex = i % imageList.length;
        const image = imageList[imgIndex].img;
        const imageHover = imageList[imgIndex].hover;

        catalog.push({
            id: `men-${i}`,
            name: name,
            category: 'men',
            collection: collection,
            price: price,
            rating: rating,
            image: image,
            imageHover: imageHover,
            sizes: collection === 'Heritage Accessories' ? ['O/S'] : sizes,
            colors: [color],
            styleProfile: {
                occasion: occasionProfiles[i % occasionProfiles.length],
                fit: fitProfiles[i % fitProfiles.length],
                color: colorProfiles[i % colorProfiles.length]
            },
            fabric: fabric,
            craft: craft,
            stock: i % 7 === 0 ? 'Low Stock' : 'In Stock'
        });
    }

    // Generate 80 Women's designs (IDs: women-1 to women-80)
    // First 3 are the Style Helper outfits
    const womenOutfits = [
        {
            id: 'women-1',
            name: 'Coquette Chikankari Mirror-Work Anarkali',
            category: 'women',
            collection: 'Chikankari',
            price: 6999,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop',
            imageHover: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop',
            sizes: ['S', 'M', 'L'],
            colors: ['Blush Pink', 'Ivory'],
            styleProfile: { occasion: 'sangeet', fit: 'regular', color: 'neutrals' },
            fabric: 'Georgette',
            craft: 'Chikankari',
            stock: 'In Stock'
        },
        {
            id: 'women-2',
            name: 'Oversized Pastel Sage Blazer & Saree Set',
            category: 'women',
            collection: 'Contemporary Fusion',
            price: 8999,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop',
            imageHover: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop',
            sizes: ['S', 'M', 'L'],
            colors: ['Sage Green', 'Ivory'],
            styleProfile: { occasion: 'office', fit: 'oversized', color: 'earthy' },
            fabric: 'Silk',
            craft: 'Zardozi',
            stock: 'In Stock'
        },
        {
            id: 'women-3',
            name: 'Organic Cotton Ajrakh Print Maxi Outfit',
            category: 'women',
            collection: 'Hand-Block Prints',
            price: 4999,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=600&auto=format&fit=crop',
            imageHover: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=600&auto=format&fit=crop',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Terracotta', 'Charcoal'],
            styleProfile: { occasion: 'casual', fit: 'regular', color: 'earthy' },
            fabric: 'Organic Cotton',
            craft: 'Block Print',
            stock: 'In Stock'
        }
    ];

    womenOutfits.forEach(item => catalog.push(item));

    for (let i = 4; i <= 80; i++) {
        const template = womenTemplates[(i - 4) % womenTemplates.length];
        const color = colors[i % colors.length];
        const name = `${color} ${template}`;
        const collection = collections[i % collections.length];
        const fabric = fabrics[i % fabrics.length];
        const craft = crafts[i % crafts.length];
        
        // Price in INR: ₹1,599 - ₹12,999
        const price = 1599 + Math.floor(((i * 277) % 11000) / 100) * 100 + 99; // ends in 99
        const rating = Math.round((4.2 + (i * 0.013) % 0.7) * 10) / 10;

        const imageList = HERITAGE_IMAGES[collection] || HERITAGE_IMAGES['Chikankari'];
        const imgIndex = i % imageList.length;
        const image = imageList[imgIndex].img;
        const imageHover = imageList[imgIndex].hover;

        catalog.push({
            id: `women-${i}`,
            name: name,
            category: 'women',
            collection: collection,
            price: price,
            rating: rating,
            image: image,
            imageHover: imageHover,
            sizes: collection === 'Heritage Accessories' ? ['O/S'] : sizes,
            colors: [color],
            styleProfile: {
                occasion: occasionProfiles[i % occasionProfiles.length],
                fit: fitProfiles[i % fitProfiles.length],
                color: colorProfiles[i % colorProfiles.length]
            },
            fabric: fabric,
            craft: craft,
            stock: i % 8 === 0 ? 'Low Stock' : 'In Stock'
        });
    }

    return catalog;
}

// ==========================================================================
// 2. Document Selectors
// ==========================================================================

const catalogScreen = document.getElementById('catalog-screen');
const styleHelperScreen = document.getElementById('style-helper-screen');

const productGrid = document.getElementById('product-grid');
const priceRangeInput = document.getElementById('price-range');
const priceRangeVal = document.getElementById('price-range-val');
const sortSelector = document.getElementById('sort-selector');
const clearFiltersBtn = document.getElementById('btn-clear-filters');
const sizeFilterChips = document.getElementById('size-filter-chips');

const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const cartBadge = document.getElementById('cart-badge');
const cartDrawerItems = document.getElementById('cart-drawer-items');
const cartEmptyState = document.getElementById('cart-empty-state');
const cartSubtotal = document.getElementById('cart-calc-subtotal');
const cartTotal = document.getElementById('cart-calc-total');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutSummaryItems = document.getElementById('checkout-summary-items');
const chkSummarySubtotal = document.getElementById('chk-summary-subtotal');
const chkSummaryTotal = document.getElementById('chk-summary-total');

// Checkout Forms
const checkoutShippingForm = document.getElementById('shipping-form');
const checkoutPaymentForm = document.getElementById('payment-form');
const checkoutSuccessDiv = document.getElementById('checkout-success');

const cardNumInput = document.getElementById('chk-cardnumber');
const cardExpiryInput = document.getElementById('chk-cardexpiry');
const cardCvvInput = document.getElementById('chk-cardcvv');
const cardTypeIcon = document.getElementById('chk-cardtype');

// Load More Pagination Selector
const btnLoadMore = document.getElementById('btn-load-more');

// ==========================================================================
// 3. Catalog Page Rendering & Infinite Scroll/Pagination (Step 1)
// ==========================================================================

function renderSkeletons() {
    productGrid.innerHTML = '';
    for (let i = 0; i < 8; i++) {
        const skeletonCard = document.createElement('div');
        skeletonCard.className = 'space-y-4 animate-pulse bg-luxury-cardbg rounded-3xl p-4 border border-luxury-charcoal/5';
        skeletonCard.innerHTML = `
            <div class="aspect-[3/4] bg-luxury-charcoal/5 rounded-2xl skeleton"></div>
            <div class="h-4 bg-luxury-charcoal/10 rounded w-1/3 mt-2"></div>
            <div class="h-5 bg-luxury-charcoal/10 rounded w-3/4"></div>
            <div class="h-4 bg-luxury-charcoal/10 rounded w-1/4"></div>
        `;
        productGrid.appendChild(skeletonCard);
    }
}

// Deep Multi-Faceted Filtering & Sorting Logic
function filterAndSortCatalog() {
    let products = state.catalog.filter(item => {
        // Gender routing filter (men, women)
        if (state.filters.gender !== 'all' && item.category !== state.filters.gender.toLowerCase()) {
            return false;
        }
        // Collections filters (checked box values like Royal Silks, Chikankari, etc.)
        if (state.filters.categories.length > 0 && !state.filters.categories.includes(item.collection)) {
            return false;
        }
        // Deep Fabric filters
        if (state.filters.fabrics.length > 0 && !state.filters.fabrics.includes(item.fabric)) {
            return false;
        }
        // Deep Craft Technique filters
        if (state.filters.crafts.length > 0 && !state.filters.crafts.includes(item.craft)) {
            return false;
        }
        // Price limit
        if (item.price > state.filters.maxPrice) {
            return false;
        }
        // Size select chip
        if (state.filters.selectedSize && !item.sizes.includes(state.filters.selectedSize) && !item.sizes.includes('O/S')) {
            return false;
        }
        // Search bar query match
        if (state.filters.searchQuery) {
            const query = state.filters.searchQuery.toLowerCase();
            return item.name.toLowerCase().includes(query) || 
                   (item.collection && item.collection.toLowerCase().includes(query)) || 
                   (item.fabric && item.fabric.toLowerCase().includes(query)) ||
                   (item.craft && item.craft.toLowerCase().includes(query));
        }
        return true;
    });

    // Sort database
    if (state.sortBy === 'price-asc') {
        products.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
        products.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating-desc') {
        products.sort((a, b) => b.rating - a.rating);
    }

    state.filteredCatalog = products;
}

function renderCatalog(append = false) {
    if (!append) {
        filterAndSortCatalog();
    }

    const products = state.filteredCatalog;
    
    // Handle 0 matches fallback inside grid
    if (products.length === 0) {
        productGrid.innerHTML = `
            <div class="col-span-full py-20 flex flex-col items-center justify-center text-center space-y-4 animate-fade-in font-sans">
                <div class="text-5xl">🧥</div>
                <h3 class="font-serif text-2xl font-bold tracking-wide">No Heritage Styles Found</h3>
                <p class="text-xs text-luxury-muted max-w-sm leading-relaxed">No items in our premium heritage catalog match your active filters. Try broadening your selection or clearing filters.</p>
                <button id="btn-inner-clear" class="mt-4 bg-luxury-charcoal text-luxury-bone text-xs font-bold tracking-widest uppercase px-6 py-3 hover:bg-luxury-gold transition rounded-xl shadow-sm">CLEAR ALL FILTERS</button>
            </div>
        `;
        btnLoadMore.style.display = 'none';

        const btnInner = document.getElementById('btn-inner-clear');
        if (btnInner) {
            btnInner.addEventListener('click', () => {
                clearFiltersBtn.click();
            });
        }
        return;
    }

    // Slice for pagination (20 items per page)
    const startIndex = append ? (state.page - 1) * state.pageSize : 0;
    const endIndex = state.page * state.pageSize;
    const pageItems = products.slice(startIndex, endIndex);

    if (!append) {
        productGrid.innerHTML = '';
    }

    // Update Mobile Count
    const mCount = document.getElementById('filtered-count');
    if (mCount) mCount.textContent = `${products.length} STYLES`;

    pageItems.forEach(item => {
        const card = document.createElement('div');
        // premium-product-card class adds rounded-3xl (palace curves), shadow, border
        card.className = 'group flex flex-col space-y-4 relative animate-fade-in premium-product-card p-4 rounded-[2rem] bg-heritage-cream/30 border-2 border-dark-earth shadow-none';
        
        let stockTag = '';
        if (item.stock === 'Low Stock') {
            stockTag = `<span class="absolute top-7 left-7 bg-heritage-cream/90 text-dark-earth text-[9px] font-extrabold px-2 py-0.5 tracking-wider uppercase z-10 rounded-md border border-dark-earth/20">Low Stock</span>`;
        }

        // Theme pastel button coloring codes depending on Category -> Changed to solid accent-terracotta
        let pastelBtnClass = 'bg-accent-terracotta hover:bg-dark-earth text-heritage-cream border border-dark-earth/10 font-bold';

        const ratingStars = '★'.repeat(Math.round(item.rating)) + '☆'.repeat(5 - Math.round(item.rating));

        card.innerHTML = `
            <div class="relative aspect-[3/4] bg-heritage-cream rounded-2xl overflow-hidden border-2 border-dark-earth/10">
                ${stockTag}
                <!-- Primary Image -->
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0">
                <!-- Secondary Image Hover cross-fade -->
                <img src="${item.imageHover}" alt="${item.name} alternate view" class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100">
                
                <!-- Quick Add hover trigger panel -->
                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col gap-2">
                    <div class="flex items-center justify-between text-heritage-cream text-[9px] font-bold tracking-wider">
                        <span>SELECT SIZE</span>
                        <span>QTY: 1</span>
                    </div>
                    <div class="flex gap-1.5">
                        ${item.sizes.map(size => `
                            <button class="btn-quick-size bg-heritage-cream/20 hover:bg-heritage-cream text-heritage-cream hover:text-dark-earth text-[10px] font-bold py-1.5 flex-grow transition rounded border border-heritage-cream/20" data-id="${item.id}" data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="flex flex-col space-y-2.5 flex-grow justify-between font-sans">
                <div class="space-y-1">
                    <span class="text-[9px] uppercase tracking-[0.25em] text-dark-earth/60 font-extrabold">${item.collection} • ${item.fabric}</span>
                    <h3 class="font-serif text-base font-extrabold tracking-wide text-dark-earth group-hover:text-accent-terracotta transition duration-300 leading-snug">${item.name}</h3>
                    <div class="text-[10px] text-accent-terracotta tracking-wider font-bold">${ratingStars} <span class="text-dark-earth/50 font-mono font-bold">(${item.rating.toFixed(1)})</span></div>
                </div>
                <div class="flex justify-between items-end pt-1">
                    <span class="font-mono text-xs font-extrabold text-dark-earth">₹${Math.round(item.price).toLocaleString('en-IN')}</span>
                    <button class="btn-quick-add text-[9px] font-bold tracking-[0.15em] uppercase px-3 py-2 rounded-lg transition-all duration-300 ${pastelBtnClass}" data-id="${item.id}">+ QUICK ADD</button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });

    // Handle Pagination Button visibility
    if (products.length > endIndex) {
        btnLoadMore.style.display = 'block';
    } else {
        btnLoadMore.style.display = 'none';
    }

    // Add quick add action bindings
    document.querySelectorAll('.btn-quick-size').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = e.target.getAttribute('data-id');
            const size = e.target.getAttribute('data-size');
            const product = state.catalog.find(p => p.id === id);
            addToCart(product, size);
        });
    });

    document.querySelectorAll('.btn-quick-add').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = e.target.getAttribute('data-id');
            const product = state.catalog.find(p => p.id === id);
            addToCart(product, product.sizes[0]);
        });
    });
}

function showScreen(screenId) {
    state.currentScreen = screenId;
    catalogScreen.classList.add('hidden');
    styleHelperScreen.classList.add('hidden');

    if (screenId === 'catalog') {
        catalogScreen.classList.remove('hidden');
    } else if (screenId === 'style-helper') {
        styleHelperScreen.classList.remove('hidden');
    }
}

// ==========================================================================
// 4. Style Helper Quiz matched Look (Step 3 Pinterest Aesthetics)
// ==========================================================================

function resetQuiz() {
    state.quiz.step = 1;
    state.quiz.selections = { occasion: null, fit: null, color: null };
    state.quiz.matchedLook = [];
    updateQuizUI();
}

function updateQuizUI() {
    const step = state.quiz.step;
    
    document.getElementById('quiz-step-1').classList.add('hidden');
    document.getElementById('quiz-step-2').classList.add('hidden');
    document.getElementById('quiz-step-3').classList.add('hidden');
    document.getElementById('quiz-result').classList.add('hidden');

    document.querySelectorAll('.quiz-card').forEach(card => card.classList.remove('active-quiz-card'));

    const stepTitle = document.getElementById('quiz-step-title');
    const stepCounter = document.getElementById('quiz-step-counter');
    const progressBar = document.getElementById('quiz-progress-bar');
    const btnNext = document.getElementById('btn-quiz-next');
    const btnBack = document.getElementById('btn-quiz-back');
    const navBar = document.getElementById('quiz-navigation');

    navBar.classList.remove('hidden');

    if (step === 1) {
        document.getElementById('quiz-step-1').classList.remove('hidden');
        stepTitle.textContent = 'OCCASION PROFILE';
        stepCounter.textContent = 'STEP 1 OF 3';
        progressBar.style.width = '33%';
        btnBack.disabled = true;
        btnNext.disabled = !state.quiz.selections.occasion;
        
        if (state.quiz.selections.occasion) {
            const card = document.querySelector(`.quiz-card[data-key="occasion"][data-value="${state.quiz.selections.occasion}"]`);
            if (card) card.classList.add('active-quiz-card');
        }

    } else if (step === 2) {
        document.getElementById('quiz-step-2').classList.remove('hidden');
        stepTitle.textContent = 'PREFERRED FIT SILHOUETTE';
        stepCounter.textContent = 'STEP 2 OF 3';
        progressBar.style.width = '66%';
        btnBack.disabled = false;
        btnNext.disabled = !state.quiz.selections.fit;

        if (state.quiz.selections.fit) {
            const card = document.querySelector(`.quiz-card[data-key="fit"][data-value="${state.quiz.selections.fit}"]`);
            if (card) card.classList.add('active-quiz-card');
        }

    } else if (step === 3) {
        document.getElementById('quiz-step-3').classList.remove('hidden');
        stepTitle.textContent = 'COLOR SPECTRUM';
        stepCounter.textContent = 'STEP 3 OF 3';
        progressBar.style.width = '100%';
        btnBack.disabled = false;
        btnNext.textContent = 'REVEAL LOOK';
        btnNext.disabled = !state.quiz.selections.color;

        if (state.quiz.selections.color) {
            const card = document.querySelector(`.quiz-card[data-key="color"][data-value="${state.quiz.selections.color}"]`);
            if (card) card.classList.add('active-quiz-card');
        }

    } else if (step === 4) {
        calculateOutfitLook();
        navBar.classList.add('hidden');
    }
}

function calculateOutfitLook() {
    // Pinterest-Trendy Cohesive Indian Outfit selection
    const card1 = state.catalog.find(item => item.id === 'women-1'); // Chikankari Suit
    const card2 = state.catalog.find(item => item.id === 'women-2'); // Fusion Blazer Saree
    const card3 = state.catalog.find(item => item.id === 'women-3'); // Block Print Cotton Maxi

    const look = [card1, card2, card3].filter(Boolean);
    state.quiz.matchedLook = look;

    const container = document.getElementById('quiz-outfit-container');
    container.innerHTML = '';

    let bundlePrice = 0;

    look.forEach(item => {
        bundlePrice += item.price;
        const card = document.createElement('div');
        // curated-outfit-card lift animations, rounded-2xl
        card.className = 'curated-outfit-card p-5 flex flex-col space-y-4 bg-heritage-cream/30 border-2 border-dark-earth rounded-[1.5rem] shadow-none';
        card.innerHTML = `
            <div class="aspect-[3/4] rounded-2xl overflow-hidden border-2 border-dark-earth/10">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <div class="flex flex-col justify-between flex-grow">
                <div class="space-y-1">
                    <span class="text-[9px] uppercase tracking-[0.25em] text-dark-earth/60 font-extrabold">${item.collection} • ${item.fabric}</span>
                    <h4 class="font-serif text-base font-extrabold tracking-wide text-dark-earth leading-tight">${item.name}</h4>
                </div>
                <div class="flex justify-between items-center mt-4 pt-3 border-t-2 border-dark-earth/10">
                    <span class="font-mono text-xs font-bold text-dark-earth">₹${Math.round(item.price).toLocaleString('en-IN')}</span>
                    <select class="quiz-item-size-select bg-heritage-cream border-2 border-dark-earth/30 rounded px-2.5 py-1 text-[10px] font-bold text-dark-earth focus:outline-none" data-id="${item.id}">
                        ${item.sizes.map(sz => `<option value="${sz}">${sz}</option>`).join('')}
                    </select>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    const discountedPrice = bundlePrice * 0.9;
    document.getElementById('quiz-bundle-price').innerHTML = `
        <span class="line-through text-dark-earth/50 text-sm mr-2 font-bold">₹${Math.round(bundlePrice).toLocaleString('en-IN')}</span> 
        ₹${Math.round(discountedPrice).toLocaleString('en-IN')} <span class="text-[10px] font-sans tracking-wide text-green-600 uppercase font-extrabold">(10% bundle applied)</span>
    `;

    document.getElementById('quiz-result').classList.remove('hidden');
}

// ==========================================================================
// 5. Slide-Out Shopping Cart Drawer
// ==========================================================================

function addToCart(product, size) {
    if (product.stock === 'Out of Stock') {
        showToast(`This item (${product.name}) is currently archived and unavailable.`, 'error');
        return;
    }

    const existing = state.cart.find(x => x.product.id === product.id && x.size === size);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({
            product: product,
            size: size,
            quantity: 1
        });
    }

    updateCartUI();
    showToast(`"${product.name}" (Size ${size}) added to your wardrobe.`);
    
    cartDrawer.classList.add('open');
    cartDrawerOverlay.classList.remove('hidden');
}

function updateCartQuantity(productId, size, change) {
    const item = state.cart.find(x => x.product.id === productId && x.size === size);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        state.cart = state.cart.filter(x => !(x.product.id === productId && x.size === size));
    }

    updateCartUI();
}

function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;
    
    cartDrawerItems.innerHTML = '';
    
    if (state.cart.length === 0) {
        cartEmptyState.classList.remove('hidden');
        cartDrawerItems.classList.add('hidden');
        document.getElementById('cart-drawer-footer').classList.add('hidden');
        cartSubtotal.textContent = '₹0';
        cartTotal.textContent = '₹0';
        return;
    }

    cartEmptyState.classList.add('hidden');
    cartDrawerItems.classList.remove('hidden');
    document.getElementById('cart-drawer-footer').classList.remove('hidden');

    let subtotal = 0;

    state.cart.forEach(item => {
        const itemCost = item.product.price * item.quantity;
        subtotal += itemCost;

        const card = document.createElement('div');
        card.className = 'flex items-center gap-4 bg-heritage-cream/40 border-2 border-dark-earth rounded-2xl p-3 relative animate-fade-in shadow-none';
        
        const itemDesc = item.size ? `<div class="text-[10px] text-accent-terracotta uppercase font-bold mt-0.5">SIZE: <span class="font-bold">${item.size}</span></div>` : '';
 
        card.innerHTML = `
            <div class="w-16 aspect-[3/4] bg-heritage-cream rounded-lg overflow-hidden flex-shrink-0 border-2 border-dark-earth/10">
                <img src="${item.product.image}" alt="${item.product.name}" class="w-full h-full object-cover">
            </div>
            <div class="flex-grow min-w-0 font-sans">
                <span class="text-[9px] uppercase tracking-[0.25em] text-dark-earth/60 font-extrabold">${item.product.collection}</span>
                <h4 class="font-serif text-xs font-extrabold tracking-wide text-dark-earth truncate">${item.product.name}</h4>
                ${itemDesc}
                <div class="font-mono text-xs font-bold mt-1 text-dark-earth">₹${Math.round(item.product.price).toLocaleString('en-IN')}</div>
            </div>
            
            <div class="flex flex-col items-end justify-between h-full py-1">
                <button class="btn-cart-remove text-dark-earth/50 hover:text-red-600 text-xs transition mb-4" data-id="${item.product.id}" data-size="${item.size}">🗑️</button>
                <div class="flex items-center border-2 border-dark-earth rounded-lg overflow-hidden text-xs bg-heritage-cream">
                    <button class="btn-qty-minus px-2 py-0.5 hover:bg-dark-earth/10 active:bg-dark-earth/20 text-dark-earth font-bold" data-id="${item.product.id}" data-size="${item.size}">-</button>
                    <span class="px-2.5 py-0.5 font-mono bg-heritage-cream text-dark-earth font-bold">${item.quantity}</span>
                    <button class="btn-qty-plus px-2 py-0.5 hover:bg-dark-earth/10 active:bg-dark-earth/20 text-dark-earth font-bold" data-id="${item.product.id}" data-size="${item.size}">+</button>
                </div>
            </div>
        `;
        cartDrawerItems.appendChild(card);
    });

    cartSubtotal.textContent = `₹${Math.round(subtotal).toLocaleString('en-IN')}`;
    cartTotal.textContent = `₹${Math.round(subtotal).toLocaleString('en-IN')}`;

    // Add list interaction listeners
    document.querySelectorAll('.btn-cart-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const size = e.target.getAttribute('data-size');
            state.cart = state.cart.filter(x => !(x.product.id === id && x.size === size));
            updateCartUI();
        });
    });

    document.querySelectorAll('.btn-qty-minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const size = e.target.getAttribute('data-size');
            updateCartQuantity(id, size, -1);
        });
    });

    document.querySelectorAll('.btn-qty-plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const size = e.target.getAttribute('data-size');
            updateCartQuantity(id, size, 1);
        });
    });

    localStorage.setItem('atelier_cart', JSON.stringify(state.cart));
}

// ==========================================================================
// 6. Multi-step Checkout System
// ==========================================================================

function openCheckoutWizard() {
    if (state.cart.length === 0) {
        showToast('Your digital wardrobe is empty. Cannot initiate checkout.', 'error');
        return;
    }

    cartDrawer.classList.remove('open');
    cartDrawerOverlay.classList.add('hidden');

    document.getElementById('tab-checkout-1').className = 'checkout-tab active-checkout-tab';
    document.getElementById('tab-checkout-2').className = 'checkout-tab';
    document.getElementById('tab-checkout-3').className = 'checkout-tab';

    document.getElementById('checkout-step-1').classList.remove('hidden');
    document.getElementById('checkout-step-2').classList.add('hidden');
    document.getElementById('checkout-step-3').classList.add('hidden');
    document.getElementById('checkout-confirm').classList.add('hidden');

    updateCheckoutSummary();

    checkoutModal.classList.remove('hidden');
    checkoutModal.classList.add('flex');
}

function updateCheckoutSummary() {
    checkoutSummaryItems.innerHTML = '';
    let total = 0;

    state.cart.forEach(item => {
        total += item.product.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'summary-item border-b-2 border-dark-earth/10 dark:border-heritage-cream/10 pb-2.5 flex justify-between items-center text-dark-earth dark:text-heritage-cream';
        div.innerHTML = `
            <div class="flex flex-col max-w-[190px]">
                <span class="summary-item-name font-serif text-sm font-extrabold text-dark-earth dark:text-heritage-cream">${item.product.name}</span>
                <span class="text-[9px] text-dark-earth/70 dark:text-heritage-cream/70 font-extrabold uppercase mt-0.5">SIZE: ${item.size} • QTY: ${item.quantity}</span>
            </div>
            <span class="summary-item-price font-mono font-bold text-xs text-dark-earth dark:text-heritage-cream">₹${Math.round(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
        `;
        checkoutSummaryItems.appendChild(div);
    });

    chkSummarySubtotal.textContent = `₹${Math.round(total).toLocaleString('en-IN')}`;
    chkSummaryTotal.textContent = `₹${Math.round(total).toLocaleString('en-IN')}`;
}

function bindCheckoutEvents() {
    document.getElementById('btn-drawer-checkout').addEventListener('click', openCheckoutWizard);
    
    document.getElementById('btn-checkout-close').addEventListener('click', () => {
        checkoutModal.classList.add('hidden');
        checkoutModal.classList.remove('flex');
    });

    checkoutShippingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        state.checkout.shipping = {
            name: document.getElementById('chk-name').value,
            email: document.getElementById('chk-email').value,
            address: document.getElementById('chk-address').value,
            city: document.getElementById('chk-city').value,
            zip: document.getElementById('chk-zip').value
        };

        document.getElementById('tab-checkout-1').classList.remove('active-checkout-tab');
        document.getElementById('tab-checkout-2').classList.add('active-checkout-tab');

        document.getElementById('checkout-step-1').classList.add('hidden');
        document.getElementById('checkout-step-2').classList.remove('hidden');
    });

    checkoutPaymentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const shp = state.checkout.shipping;
        document.getElementById('rev-name').textContent = shp.name;
        document.getElementById('rev-email').textContent = shp.email;
        document.getElementById('rev-address').textContent = `${shp.address}, ${shp.city} ${shp.zip}`;

        document.getElementById('tab-checkout-2').classList.remove('active-checkout-tab');
        document.getElementById('tab-checkout-3').classList.add('active-checkout-tab');

        document.getElementById('checkout-step-2').classList.add('hidden');
        document.getElementById('checkout-step-3').classList.remove('hidden');
    });

    document.getElementById('btn-checkout-back-shipping').addEventListener('click', () => {
        document.getElementById('tab-checkout-2').classList.remove('active-checkout-tab');
        document.getElementById('tab-checkout-1').classList.add('active-checkout-tab');
        
        checkoutPaymentForm.classList.add('hidden');
        checkoutShippingForm.classList.remove('hidden');
    });

    document.getElementById('btn-checkout-back-payment').addEventListener('click', () => {
        document.getElementById('tab-checkout-3').classList.remove('active-checkout-tab');
        document.getElementById('tab-checkout-2').classList.add('active-checkout-tab');
        
        document.getElementById('checkout-step-3').classList.add('hidden');
        checkoutPaymentForm.classList.remove('hidden');
    });

    document.getElementById('btn-checkout-submit').addEventListener('click', () => {
        const btn = document.getElementById('btn-checkout-submit');
        btn.disabled = true;
        btn.textContent = 'AUTHORIZING TRANSACTION...';

        setTimeout(() => {
            const shp = state.checkout.shipping;
            const orderNo = `#ZAR-${Math.floor(100000 + Math.random() * 900000)}`;
            const grandTotal = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

            document.getElementById('order-ref-no').textContent = orderNo;
            document.getElementById('order-ref-total').textContent = `₹${Math.round(grandTotal).toLocaleString('en-IN')}`;

            state.cart = [];
            localStorage.removeItem('atelier_cart');
            updateCartUI();

            document.getElementById('tab-checkout-3').classList.remove('active-checkout-tab');
            document.getElementById('checkout-step-3').classList.add('hidden');
            document.getElementById('checkout-confirm').classList.remove('hidden');

            btn.disabled = false;
            btn.textContent = 'AUTHORIZE & FINALIZE';
            
            checkoutShippingForm.reset();
            checkoutPaymentForm.reset();
            cardTypeIcon.textContent = '💳';
        }, 1800);
    });

    document.getElementById('btn-checkout-finish').addEventListener('click', () => {
        checkoutModal.classList.add('hidden');
        checkoutModal.classList.remove('flex');
    });

    cardNumInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 16);
        let formatted = '';
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += ' ';
            formatted += val[i];
        }
        e.target.value = formatted;

        if (val.startsWith('4')) {
            cardTypeIcon.textContent = 'Ⓜ️ Visa';
        } else if (val.startsWith('5')) {
            cardTypeIcon.textContent = '🪪 Mastercard';
        } else {
            cardTypeIcon.textContent = '💳';
        }
    });

    cardExpiryInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (val.length > 2) {
            e.target.value = `${val.substring(0, 2)}/${val.substring(2)}`;
        } else {
            e.target.value = val;
        }
    });

    cardCvvInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
    });
}

// ==========================================================================
// 8. Toast Notifications Engine
// ==========================================================================

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-slide-in flex items-center gap-3 bg-dark-earth text-heritage-cream border-2 border-dark-earth rounded-2xl px-5 py-4 w-80 text-xs font-bold pointer-events-auto';
    
    if (type === 'error') {
        toast.className = 'toast-slide-in flex items-center gap-3 bg-red-950 text-red-200 border border-red-800 rounded-2xl shadow-xl px-5 py-4 w-80 text-xs font-semibold pointer-events-auto';
    }

    const typeSymbol = type === 'error' ? '⚠️' : '✨';
    toast.innerHTML = `
        <span class="text-base">${typeSymbol}</span>
        <div class="flex-grow leading-relaxed">${message}</div>
        <button class="btn-toast-close opacity-65 hover:opacity-100 transition text-sm font-bold">&times;</button>
    `;

    container.appendChild(toast);

    const closeToast = () => {
        toast.classList.remove('toast-slide-in');
        toast.classList.add('toast-slide-out');
        setTimeout(() => toast.remove(), 400);
    };

    toast.querySelector('.btn-toast-close').addEventListener('click', closeToast);
    setTimeout(closeToast, 3200);
}

// ==========================================================================
// 9. Style Helper Visual Quiz Selector Logic
// ==========================================================================

function bindQuizEvents() {
    const btnNext = document.getElementById('btn-quiz-next');
    const btnBack = document.getElementById('btn-quiz-back');

    document.querySelectorAll('.quiz-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const cardElement = e.target.closest('.quiz-card');
            const key = cardElement.getAttribute('data-key');
            const val = cardElement.getAttribute('data-value');

            state.quiz.selections[key] = val;

            const currentStepDiv = document.getElementById(`quiz-step-${state.quiz.step}`);
            currentStepDiv.querySelectorAll('.quiz-card').forEach(c => c.classList.remove('active-quiz-card'));
            cardElement.classList.add('active-quiz-card');

            btnNext.disabled = false;

            setTimeout(() => {
                if (state.quiz.step < 3) {
                    state.quiz.step += 1;
                    updateQuizUI();
                }
            }, 350);
        });
    });

    btnBack.addEventListener('click', () => {
        if (state.quiz.step > 1) {
            state.quiz.step -= 1;
            updateQuizUI();
        }
    });

    btnNext.addEventListener('click', () => {
        if (state.quiz.step < 4) {
            state.quiz.step += 1;
            updateQuizUI();
        }
    });

    document.getElementById('style-helper-trigger').addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('style-helper');
        resetQuiz();
        
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
        document.getElementById('style-helper-trigger').classList.add('active-link');
    });

    document.getElementById('mobile-style-helper-trigger').addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('style-helper');
        resetQuiz();
        document.getElementById('mobile-menu').classList.add('hidden');
    });

    document.getElementById('btn-quiz-add-bundle').addEventListener('click', () => {
        const selects = document.querySelectorAll('.quiz-item-size-select');
        let sizesMap = {};
        selects.forEach(sel => {
            sizesMap[sel.getAttribute('data-id')] = sel.value;
        });

        state.quiz.matchedLook.forEach(item => {
            const size = sizesMap[item.id] || item.sizes[0];
            addToCart(item, size);
        });

        showToast('Your curated capsule outfit look was successfully added to your wardrobe.');
        showScreen('catalog');
        
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
        document.querySelector('.nav-link[data-filter="all"]').classList.add('active-link');
    });
}

// ==========================================================================
// 10. Filter Sidebar / Search / Sort Event Mappings
// ==========================================================================

function bindFilterEvents() {
    // Categories checkbox selection changed
    document.querySelectorAll('input[name="category"]').forEach(box => {
        box.addEventListener('change', () => {
            const checked = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(b => b.value);
            state.filters.categories = checked;
            state.page = 1; // Reset to page 1 on filter change
            renderCatalog();
        });
    });

    // Fabric checkbox selection changed
    document.querySelectorAll('input[name="fabric"]').forEach(box => {
        box.addEventListener('change', () => {
            const checked = Array.from(document.querySelectorAll('input[name="fabric"]:checked')).map(b => b.value);
            state.filters.fabrics = checked;
            state.page = 1; // Reset page
            renderCatalog();
        });
    });

    // Craft Technique checkbox selection changed
    document.querySelectorAll('input[name="craft"]').forEach(box => {
        box.addEventListener('change', () => {
            const checked = Array.from(document.querySelectorAll('input[name="craft"]:checked')).map(b => b.value);
            state.filters.crafts = checked;
            state.page = 1; // Reset page
            renderCatalog();
        });
    });

    priceRangeInput.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.filters.maxPrice = val;
        priceRangeVal.textContent = '₹' + val.toLocaleString('en-IN');
        state.page = 1; // Reset page
        renderCatalog();
    });

    const chips = document.querySelectorAll('.size-chip');
    chips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            const size = e.target.getAttribute('data-size');
            if (state.filters.selectedSize === size) {
                state.filters.selectedSize = null;
                e.target.classList.remove('active-chip');
            } else {
                chips.forEach(c => c.classList.remove('active-chip'));
                state.filters.selectedSize = size;
                e.target.classList.add('active-chip');
            }
            state.page = 1; // Reset page
            renderCatalog();
        });
    });

    clearFiltersBtn.addEventListener('click', () => {
        document.querySelectorAll('input[name="category"]:checked').forEach(b => b.checked = false);
        document.querySelectorAll('input[name="fabric"]:checked').forEach(b => b.checked = false);
        document.querySelectorAll('input[name="craft"]:checked').forEach(b => b.checked = false);
        state.filters.categories = [];
        state.filters.fabrics = [];
        state.filters.crafts = [];
        state.filters.maxPrice = 15000;
        priceRangeInput.value = 15000;
        priceRangeVal.textContent = '₹15,000';
        chips.forEach(c => c.classList.remove('active-chip'));
        state.filters.selectedSize = null;
        state.page = 1; // Reset page
        renderCatalog();
    });

    sortSelector.addEventListener('change', (e) => {
        state.sortBy = e.value || e.target.value;
        state.page = 1; // Reset page
        renderCatalog();
    });

    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filterType = e.target.getAttribute('data-filter');
            if (!filterType) return;

            navLinks.forEach(l => l.classList.remove('active-link'));
            
            document.querySelectorAll(`.nav-link[data-filter="${filterType}"], .mobile-nav-link[data-filter="${filterType}"]`).forEach(el => {
                el.classList.add('active-link');
            });

            state.filters.gender = filterType;
            state.page = 1; // Reset page
            showScreen('catalog');
            renderCatalog();

            document.getElementById('mobile-menu').classList.add('hidden');
        });
    });

    const searchBars = [document.getElementById('search-bar'), document.getElementById('mobile-search-bar')];
    searchBars.forEach(bar => {
        bar.addEventListener('input', (e) => {
            state.filters.searchQuery = e.target.value;
            state.page = 1; // Reset page
            showScreen('catalog');
            renderCatalog();
        });
    });

    document.getElementById('menu-toggle').addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.toggle('hidden');
    });

    document.getElementById('nav-brand').addEventListener('click', (e) => {
        e.preventDefault();
        state.filters.gender = 'all';
        state.filters.categories = [];
        state.filters.fabrics = [];
        state.filters.crafts = [];
        state.filters.maxPrice = 15000;
        priceRangeInput.value = 15000;
        priceRangeVal.textContent = '₹15,000';
        state.filters.selectedSize = null;
        state.filters.searchQuery = '';
        state.sortBy = 'featured';
        state.page = 1; // Reset page
        document.querySelectorAll('input[name="category"]:checked').forEach(b => b.checked = false);
        document.querySelectorAll('input[name="fabric"]:checked').forEach(b => b.checked = false);
        document.querySelectorAll('input[name="craft"]:checked').forEach(b => b.checked = false);
        chips.forEach(c => c.classList.remove('active-chip'));
        
        navLinks.forEach(l => l.classList.remove('active-link'));
        document.querySelector('.nav-link[data-filter="all"]').classList.add('active-link');
        
        showScreen('catalog');
        renderCatalog();
    });

    document.getElementById('btn-cart-close').addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        cartDrawerOverlay.classList.add('hidden');
    });

    cartDrawerOverlay.addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        cartDrawerOverlay.classList.add('hidden');
    });

    document.getElementById('cart-btn').addEventListener('click', () => {
        cartDrawer.classList.add('open');
        cartDrawerOverlay.classList.remove('hidden');
    });

    document.getElementById('btn-cart-shop').addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        cartDrawerOverlay.classList.add('hidden');
        showScreen('catalog');
    });

    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thank you for subscribing to ZARI & CO. archives.');
        e.target.reset();
    });

    // Pagination Load More Click Binding
    btnLoadMore.addEventListener('click', () => {
        state.page += 1;
        renderCatalog(true); // pass true to append items
    });

    // Mobile Filters Sidebar Toggle
    const mobileFilterTrigger = document.getElementById('mobile-filter-trigger');
    const mobileFilterDrawer = document.getElementById('mobile-filter-drawer');
    const mobileFilterOverlay = document.getElementById('mobile-filter-overlay');
    const btnMobileFilterClose = document.getElementById('btn-mobile-filter-close');

    if (mobileFilterTrigger) {
        mobileFilterTrigger.addEventListener('click', () => {
            const sidebarHtml = document.getElementById('sidebar-filters').innerHTML;
            const mobileBody = document.getElementById('mobile-filter-body');
            mobileBody.innerHTML = sidebarHtml;

            // Categories checkboxes sync
            mobileBody.querySelectorAll('input[name="category"]').forEach(box => {
                if (state.filters.categories.includes(box.value)) {
                    box.checked = true;
                }
                box.addEventListener('change', () => {
                    const checked = Array.from(mobileBody.querySelectorAll('input[name="category"]:checked')).map(b => b.value);
                    state.filters.categories = checked;
                    state.page = 1;
                    document.querySelectorAll('input[name="category"]').forEach(b => {
                        b.checked = checked.includes(b.value);
                    });
                    renderCatalog();
                });
            });

            // Fabric checkboxes sync
            mobileBody.querySelectorAll('input[name="fabric"]').forEach(box => {
                if (state.filters.fabrics.includes(box.value)) {
                    box.checked = true;
                }
                box.addEventListener('change', () => {
                    const checked = Array.from(mobileBody.querySelectorAll('input[name="fabric"]:checked')).map(b => b.value);
                    state.filters.fabrics = checked;
                    state.page = 1;
                    document.querySelectorAll('input[name="fabric"]').forEach(b => {
                        b.checked = checked.includes(b.value);
                    });
                    renderCatalog();
                });
            });

            // Craft checkboxes sync
            mobileBody.querySelectorAll('input[name="craft"]').forEach(box => {
                if (state.filters.crafts.includes(box.value)) {
                    box.checked = true;
                }
                box.addEventListener('change', () => {
                    const checked = Array.from(mobileBody.querySelectorAll('input[name="craft"]:checked')).map(b => b.value);
                    state.filters.crafts = checked;
                    state.page = 1;
                    document.querySelectorAll('input[name="craft"]').forEach(b => {
                        b.checked = checked.includes(b.value);
                    });
                    renderCatalog();
                });
            });

            const mobilePrice = mobileBody.querySelector('#price-range');
            if (mobilePrice) {
                mobilePrice.value = state.filters.maxPrice;
                mobileBody.querySelector('#price-range-val').textContent = '₹' + state.filters.maxPrice.toLocaleString('en-IN');
                mobilePrice.addEventListener('input', (e) => {
                    const val = parseFloat(e.target.value);
                    state.filters.maxPrice = val;
                    mobileBody.querySelector('#price-range-val').textContent = '₹' + val.toLocaleString('en-IN');
                    priceRangeInput.value = val;
                    priceRangeVal.textContent = '₹' + val.toLocaleString('en-IN');
                    state.page = 1;
                    renderCatalog();
                });
            }

            const mobileChips = mobileBody.querySelectorAll('.size-chip');
            mobileChips.forEach(chip => {
                const size = chip.getAttribute('data-size');
                if (state.filters.selectedSize === size) {
                    chip.classList.add('active-chip');
                }
                chip.addEventListener('click', (e) => {
                    if (state.filters.selectedSize === size) {
                        state.filters.selectedSize = null;
                        chip.classList.remove('active-chip');
                        chips.forEach(c => c.classList.remove('active-chip'));
                    } else {
                        mobileChips.forEach(c => c.classList.remove('active-chip'));
                        chips.forEach(c => c.classList.remove('active-chip'));
                        state.filters.selectedSize = size;
                        chip.classList.add('active-chip');
                        document.querySelector(`.size-chip[data-size="${size}"]`).classList.add('active-chip');
                    }
                    state.page = 1;
                    renderCatalog();
                });
            });

            const mobileClear = mobileBody.querySelector('#btn-clear-filters');
            if (mobileClear) {
                mobileClear.addEventListener('click', () => {
                    clearFiltersBtn.click();
                    mobileBody.querySelectorAll('input[name="category"]:checked').forEach(b => b.checked = false);
                    mobileBody.querySelectorAll('input[name="fabric"]:checked').forEach(b => b.checked = false);
                    mobileBody.querySelectorAll('input[name="craft"]:checked').forEach(b => b.checked = false);
                    mobilePrice.value = 15000;
                    mobileBody.querySelector('#price-range-val').textContent = '₹15,000';
                    mobileChips.forEach(c => c.classList.remove('active-chip'));
                });
            }

            mobileFilterDrawer.classList.add('open');
            mobileFilterOverlay.classList.remove('hidden');
        });
    }

    if (btnMobileFilterClose) {
        btnMobileFilterClose.addEventListener('click', () => {
            mobileFilterDrawer.classList.remove('open');
            mobileFilterOverlay.classList.add('hidden');
        });
    }

    if (mobileFilterOverlay) {
        mobileFilterOverlay.addEventListener('click', () => {
            mobileFilterDrawer.classList.remove('open');
            mobileFilterOverlay.classList.add('hidden');
        });
    }
}

// ==========================================================================
// 11. Theme Initialization & Toggle Logic
// ==========================================================================
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-sun-icon');
    const moonIcon = document.getElementById('theme-moon-icon');
    const htmlEl = document.documentElement;

    const applyTheme = (theme) => {
        if (theme === 'dark') {
            htmlEl.classList.add('dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            htmlEl.classList.remove('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    };

    // Get theme from local storage or system preference
    let savedTheme = localStorage.getItem('zari_theme');
    if (!savedTheme) {
        savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlEl.classList.contains('dark') ? 'dark' : 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
            localStorage.setItem('zari_theme', newTheme);
            showToast(`Theme switched to ${newTheme} mode.`);
        });
    }
}

// ==========================================================================
// 12. Engine Bootstrap
// ==========================================================================

window.addEventListener('DOMContentLoaded', () => {
    // 0. Initialize Light/Dark Theme System
    initTheme();

    // 1. Scaled mock catalog generation
    state.catalog = generateExpandedDesiCatalog();

    renderSkeletons();
    
    bindFilterEvents();
    bindQuizEvents();
    bindCheckoutEvents();

    const cached = localStorage.getItem('atelier_cart');
    if (cached) {
        state.cart = JSON.parse(cached);
    }
    updateCartUI();

    setTimeout(() => {
        showScreen('catalog');
        renderCatalog();
    }, 600);
});
