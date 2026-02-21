import { PRODUCTS_DATA, REVIEWS_DATA } from './products.js';

export function initUI() {
    const mainContent = document.getElementById('main-content');

    // Nigerian Naira formatter
    function formatNaira(amount) {
        return '\u20A6' + Math.round(amount).toLocaleString('en-NG');
    }
    const header = document.getElementById('main-header');
    const footer = document.getElementById('main-footer');

    // Helper: render star icons
    function renderStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars += '<span style="color: #FFD700; font-size: 1rem;">★</span>';
            } else if (i - rating < 1 && i - rating > 0) {
                stars += '<span style="color: #FFD700; font-size: 1rem;">★</span>';
            } else {
                stars += '<span style="color: #555; font-size: 1rem;">★</span>';
            }
        }
        return stars;
    }

    // Header Template
    function renderHeader(user) {
        header.innerHTML = `
            <nav class="container nav-wrapper">
                <a href="#home" class="logo" style="font-size: 1.5rem; font-weight: 700; color: var(--color-primary); display: flex; align-items: center; gap: 0.5rem;">
                    <img src="logo.jpg" alt="Crop Connect Logo" style="height: 40px; width: 40px; border-radius: 50%; object-fit: cover;">
                    CROP CONNECT
                </a>

                <!-- Mobile: right-side controls (cart icon + hamburger) -->
                <div class="nav-mobile-controls">
                    <a href="#cart" class="cart-icon" style="position: relative;">
                        <i data-lucide="shopping-cart"></i>
                        <span id="cart-count" style="position: absolute; top: -8px; right: -8px; background: var(--color-accent); color: var(--color-bg-dark); font-size: 0.75rem; padding: 2px 6px; border-radius: 50%; font-weight: 700;">0</span>
                    </a>
                    <button id="hamburger-btn" class="hamburger-btn" aria-label="Toggle menu">
                        <span></span><span></span><span></span>
                    </button>
                </div>

                <!-- Desktop nav links -->
                <div class="nav-links" id="nav-links">
                    <a href="#home" class="nav-link">Home</a>
                    <a href="#shop" class="nav-link">Shop</a>
                    ${user
                ? `<span style="color: var(--color-primary);">Hi, ${user.name}</span>
                           <button id="logout-btn" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Logout</button>`
                : `<a href="#login" class="btn btn-primary">Login</a>`
            }
                    <!-- Desktop-only cart icon -->
                    <a href="#cart" class="cart-icon nav-cart-desktop" style="position: relative;">
                        <i data-lucide="shopping-cart"></i>
                        <span id="cart-count-desktop" style="position: absolute; top: -8px; right: -8px; background: var(--color-accent); color: var(--color-bg-dark); font-size: 0.75rem; padding: 2px 6px; border-radius: 50%; font-weight: 700;">0</span>
                    </a>
                </div>
            </nav>
        `;
        if (window.lucide) window.lucide.createIcons();

        // Hamburger toggle
        const hamburger = document.getElementById('hamburger-btn');
        const navLinks = document.getElementById('nav-links');
        if (hamburger && navLinks) {
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('nav-open');
                hamburger.classList.toggle('is-open');
            });
            // Close menu when a nav link is clicked
            navLinks.querySelectorAll('a, button').forEach(el => {
                el.addEventListener('click', () => {
                    navLinks.classList.remove('nav-open');
                    hamburger.classList.remove('is-open');
                });
            });
        }
    }

    function renderFooter() {
        footer.innerHTML = `
            <div class="container" style="padding: 4rem 1rem; border-top: 1px solid var(--color-border); margin-top: 4rem;">
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; text-align: left; margin-bottom: 3.5rem;">
                    <div>
                        <a href="#home" class="logo" style="font-size: 1.5rem; font-weight: 700; color: var(--color-primary); display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem;">
                            <img src="logo.jpg" alt="Crop Connect Logo" style="height: 40px; width: 40px; border-radius: 50%; object-fit: cover;">
                            CROP CONNECT
                        </a>
                        <p style="color: var(--color-text-muted); line-height: 1.6;">Premium organic produce delivered directly from local farmers to your doorstep.</p>
                    </div>
                    <div>
                        <h4 style="color: var(--color-text-main); margin-bottom: 1.25rem;">Quick Links</h4>
                        <ul style="color: var(--color-text-muted); display: flex; flex-direction: column; gap: 0.75rem;">
                            <li><a href="#home" class="nav-link">Home</a></li>
                            <li><a href="#shop" class="nav-link">Shop</a></li>
                            <li><a href="#reviews" class="nav-link">Reviews</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: var(--color-text-main); margin-bottom: 1.25rem;">For Producers</h4>
                        <ul style="color: var(--color-text-muted); display: flex; flex-direction: column; gap: 0.75rem;">
                            <li><a href="#farmers" class="nav-link">Farmer Program</a></li>
                            <li><a href="#about" class="nav-link">Our Story</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: var(--color-text-main); margin-bottom: 1.25rem;">Connect</h4>
                        <div class="flex" style="gap: 1rem;">
                            <a href="#" class="nav-link"><i data-lucide="instagram"></i></a>
                            <a href="#" class="nav-link"><i data-lucide="facebook"></i></a>
                            <a href="#" class="nav-link"><i data-lucide="twitter"></i></a>
                        </div>
                    </div>
                </div>
                <div style="text-align: center; padding-top: 2rem; border-top: 1px solid var(--color-border);">
                    <p style="color: var(--color-text-muted); font-size: 0.9rem;">&copy; 2026 CROP CONNECT. All rights reserved.</p>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    function renderHome() {
        mainContent.innerHTML = `
            <!-- HERO - Full Viewport -->
            <section class="hero" style="min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 2rem 1rem; background: linear-gradient(135deg, rgba(0,0,0,0.75), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1500&q=80'); background-size: cover; background-position: center; background-attachment: fixed; position: relative;">
                <div style="animation: fadeInUp 0.8s ease-out;">
                    <span style="display: inline-block; padding: 0.5rem 1.25rem; background: rgba(76,175,80,0.2); border: 1px solid var(--color-primary); border-radius: 50px; color: var(--color-primary); font-size: 0.9rem; margin-bottom: 1.5rem;">🌿 100% Organic & Farm Fresh</span>
                    <h1 style="font-size: 4rem; margin-bottom: 1.5rem; color: var(--color-text-main); text-shadow: 0 2px 8px rgba(0,0,0,0.5); line-height: 1.15;">Fresh From <br><span style='color: var(--color-primary);'>The Field</span></h1>
                    <p style="font-size: 1.3rem; color: #ccc; margin-bottom: 2.5rem; max-width: 600px; margin-left: auto; margin-right: auto;">
                        Premium organic produce delivered directly from local farmers to your doorstep. Taste the difference.
                    </p>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <a href="#shop" class="btn btn-primary" style="font-size: 1.15rem; padding: 1rem 2.5rem;"><i data-lucide="shopping-bag" style="width:20px;height:20px;"></i> Shop Now</a>
                        <a href="#reviews" class="btn btn-outline" style="font-size: 1.15rem; padding: 1rem 2.5rem;"><i data-lucide="star" style="width:20px;height:20px;"></i> See Reviews</a>
                    </div>
                </div>
                <div style="position: absolute; bottom: 2rem; animation: bounce 2s infinite;">
                    <i data-lucide="chevron-down" style="color: var(--color-text-muted); width: 32px; height: 32px;"></i>
                </div>
            </section>

            <!-- WHY CHOOSE US -->
            <section style="padding: 5rem 1rem;" class="container">
                <h2 style="font-size: 2.25rem; text-align: center; margin-bottom: 0.5rem;">Why Choose <span style='color: var(--color-primary);'>CROP CONNECT</span>?</h2>
                <p style="text-align: center; color: var(--color-text-muted); margin-bottom: 3rem; max-width: 500px; margin-left: auto; margin-right: auto;">We bring the farm experience to your home.</p>
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
                    <div style="background: var(--color-bg-card); border-radius: 16px; padding: 2rem; border: 1px solid var(--color-border); text-align: center; transition: var(--transition-normal);" class="feature-card">
                        <div style="width: 60px; height: 60px; background: rgba(76,175,80,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;"><i data-lucide="leaf" style="color: var(--color-primary);"></i></div>
                        <h3 style="margin-bottom: 0.5rem;">100% Organic</h3>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem;">All our produce is grown without pesticides or synthetic fertilizers.</p>
                    </div>
                    <div style="background: var(--color-bg-card); border-radius: 16px; padding: 2rem; border: 1px solid var(--color-border); text-align: center; transition: var(--transition-normal);" class="feature-card">
                        <div style="width: 60px; height: 60px; background: rgba(76,175,80,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;"><i data-lucide="truck" style="color: var(--color-primary);"></i></div>
                        <h3 style="margin-bottom: 0.5rem;">Free Delivery</h3>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem;">Free doorstep delivery on all orders. Fresh from farm to you.</p>
                    </div>
                    <div style="background: var(--color-bg-card); border-radius: 16px; padding: 2rem; border: 1px solid var(--color-border); text-align: center; transition: var(--transition-normal);" class="feature-card">
                        <div style="width: 60px; height: 60px; background: rgba(76,175,80,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;"><i data-lucide="heart" style="color: var(--color-primary);"></i></div>
                        <h3 style="margin-bottom: 0.5rem;">Support Local</h3>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem;">Every purchase directly supports local farmers and their families.</p>
                    </div>
                </div>
            </section>

            <!-- FEATURED PREVIEW -->
            <section style="padding: 5rem 1rem; background: var(--color-bg-card); border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
                <div class="container">
                    <div class="flex" style="justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
                        <h2 style="font-size: 2rem; border-left: 4px solid var(--color-primary); padding-left: 1rem;">Popular This Week</h2>
                        <a href="#shop" class="btn btn-outline" style="padding: 0.5rem 1.25rem;">View All Products →</a>
                    </div>
                    <div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 2rem;">
                        ${PRODUCTS_DATA.slice(0, 3).map(product => `
                            <div class="product-card" style="background: var(--color-bg-dark); border-radius: 12px; overflow: hidden; transition: var(--transition-normal); border: 1px solid var(--color-border); display: flex; flex-direction: column;">
                                <div style="height: 200px; overflow: hidden; position: relative;">
                                    <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease;">
                                    <span style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem;">${product.category}</span>
                                </div>
                                <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column;">
                                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                                        <h3 style="font-size: 1.15rem;">${product.name}</h3>
                                        <span style="color: var(--color-primary); font-weight: 700;">${formatNaira(product.price)}</span>
                                    </div>
                                    <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 1.5rem; flex: 1;">${product.description}</p>
                                    <button class="btn btn-outline add-to-cart-btn" data-id="${product.id}" style="width: 100%; justify-content: center;">
                                        <i data-lucide="plus"></i> Add to Cart
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- CUSTOMER REVIEWS -->
            <section style="padding: 5rem 1rem;" class="container">
                <h2 style="font-size: 2.25rem; text-align: center; margin-bottom: 0.5rem;">What Our Customers Say</h2>
                <p style="text-align: center; color: var(--color-text-muted); margin-bottom: 3rem; max-width: 500px; margin-left: auto; margin-right: auto;">Real reviews from real people who love fresh produce.</p>

                <!-- Rating Gauge -->
                <div class="grid" style="grid-template-columns: 300px 1fr; gap: 3rem; align-items: start; margin-bottom: 3rem;">
                    <div style="background: var(--color-bg-card); border-radius: 16px; padding: 2rem; border: 1px solid var(--color-border); text-align: center;">
                        <div style="font-size: 4rem; font-weight: 700; color: var(--color-primary); line-height: 1;">4.8</div>
                        <div style="margin: 0.5rem 0; font-size: 1.5rem;">${renderStars(4.8)}</div>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem;">Based on 1,062 reviews</p>
                        
                        <!-- Star Breakdown Bars -->
                        <div style="margin-top: 1.5rem; text-align: left;">
                            ${[5, 4, 3, 2, 1].map(star => {
            const percentages = { 5: 78, 4: 16, 3: 4, 2: 1, 1: 1 };
            const pct = percentages[star];
            return `
                                    <div class="flex" style="align-items: center; gap: 0.5rem; margin-bottom: 0.4rem;">
                                        <span style="color: var(--color-text-muted); font-size: 0.85rem; min-width: 15px;">${star}</span>
                                        <span style="color: #FFD700; font-size: 0.85rem;">★</span>
                                        <div style="flex: 1; height: 8px; background: var(--color-bg-dark); border-radius: 4px; overflow: hidden;">
                                            <div style="width: ${pct}%; height: 100%; background: var(--color-primary); border-radius: 4px; transition: width 0.5s ease;"></div>
                                        </div>
                                        <span style="color: var(--color-text-muted); font-size: 0.8rem; min-width: 35px; text-align: right;">${pct}%</span>
                                    </div>
                                `;
        }).join('')}
                        </div>
                    </div>

                    <!-- Review Cards -->
                    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                        ${REVIEWS_DATA.slice(0, 4).map(review => `
                            <div class="review-card" style="background: var(--color-bg-card); border-radius: 12px; padding: 1.5rem; border: 1px solid var(--color-border); transition: var(--transition-normal);">
                                <div class="flex" style="justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                                    <div class="flex" style="align-items: center; gap: 0.75rem;">
                                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary)); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; color: white;">${review.avatar}</div>
                                        <div>
                                            <div style="font-weight: 600;">${review.name}</div>
                                            <div style="font-size: 0.8rem; color: var(--color-text-muted);">${review.date} · ${review.product}</div>
                                        </div>
                                    </div>
                                    <div>${renderStars(review.rating)}</div>
                                </div>
                                <p style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.5;">${review.comment}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="text-align: center;">
                    <a href="#reviews" class="btn btn-outline">See All Reviews</a>
                </div>
            </section>

            <!-- CTA BANNER -->
            <section style="padding: 5rem 1rem; text-align: center;" class="container">
                <div style="background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary)); border-radius: 20px; padding: 4rem 2rem;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: white;">Ready to Eat Fresh?</h2>
                    <p style="font-size: 1.15rem; color: rgba(255,255,255,0.85); margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto;">Join thousands of happy customers who choose farm-fresh every week.</p>
                    <a href="#shop" class="btn" style="background: white; color: var(--color-primary-dark); font-size: 1.1rem; padding: 1rem 2.5rem;">Browse Products</a>
                </div>
            </section>
        `;
    }

    function renderShop(products) {
        // Filter products by category
        const fruits = products.filter(p => p.category === 'Fruits');
        const vegetables = products.filter(p => p.category === 'Vegetables');
        const grains = products.filter(p => p.category === 'Grains');

        // Helper to render a product grid
        const renderGrid = (items) => {
            if (items.length === 0) return '<p style="color: var(--color-text-muted);">No products available in this category.</p>';
            return `
                <div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 2rem;">
                    ${items.map(product => `
                        <div class="product-card" style="background: var(--color-bg-card); border-radius: 12px; overflow: hidden; transition: var(--transition-normal); border: 1px solid var(--color-border); display: flex; flex-direction: column;">
                            <div style="height: 220px; overflow: hidden; position: relative;">
                                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease;">
                                <span style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem;">${product.category}</span>
                            </div>
                            <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column;">
                                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                                    <h3 style="font-size: 1.25rem;">${product.name}</h3>
                                    <span style="color: var(--color-primary); font-weight: 700; font-size: 1.1rem;">${formatNaira(product.price)} <span style="font-size: 0.8rem; color: var(--color-text-muted); font-weight: 400;">/ ${product.unit}</span></span>
                                </div>
                                <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 0.5rem; flex: 1;">${product.description}</p>
                                <div style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                                    ${renderStars(product.rating || 4.5)}
                                    <span style="color: var(--color-text-muted); font-size: 0.8rem;">(${product.reviewCount || 0})</span>
                                </div>
                                <button class="btn btn-outline add-to-cart-btn" data-id="${product.id}" style="width: 100%; justify-content: center;">
                                    <i data-lucide="plus"></i> Add to Cart
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        };

        mainContent.innerHTML = `
            <section class="container" style="padding: 3rem 1rem;">
                <div style="margin-bottom: 2rem;">
                    <a href="#home" style="color: var(--color-text-muted); font-size: 0.9rem;">← Back to Home</a>
                </div>
                
                <div class="flex" style="justify-content: space-between; align-items: center; margin-bottom: 3rem; flex-wrap: wrap; gap: 1rem;">
                    <h1 style="font-size: 2.5rem; border-left: 4px solid var(--color-primary); padding-left: 1rem;">Our Produce</h1>
                    <div style="color: var(--color-text-muted);">Showing ${products.length} items</div>
                </div>

                <!-- Fruits Section -->
                <div style="margin-bottom: 4rem;">
                    <h2 style="font-size: 1.75rem; margin-bottom: 1.5rem; color: var(--color-primary); display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="apple"></i> Fresh Fruits
                    </h2>
                    ${renderGrid(fruits)}
                </div>

                <!-- Vegetables Section -->
                <div style="margin-bottom: 4rem;">
                    <h2 style="font-size: 1.75rem; margin-bottom: 1.5rem; color: var(--color-primary); display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="carrot"></i> Farm Vegetables
                    </h2>
                    ${renderGrid(vegetables)}
                </div>

                <!-- Grains Section -->
                <div style="margin-bottom: 2rem;">
                    <h2 style="font-size: 1.75rem; margin-bottom: 1.5rem; color: var(--color-primary); display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="wheat"></i> Whole Grains
                    </h2>
                    ${renderGrid(grains)}
                </div>
            </section>
        `;
    }

    function renderCart(items, total) {
        if (items.length === 0) {
            mainContent.innerHTML = `
                <div class="container" style="padding: 4rem 1rem; text-align: center;">
                    <div style="font-size: 4rem; color: var(--color-text-muted); margin-bottom: 1rem;"><i data-lucide="shopping-cart"></i></div>
                    <h2 style="margin-bottom: 1rem;">Your cart is empty</h2>
                    <p style="color: var(--color-text-muted); margin-bottom: 2rem;">Looks like you haven't added anything yet.</p>
                    <a href="#home" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            return;
        }

        mainContent.innerHTML = `
            <div class="container" style="padding: 4rem 1rem;">
                <div class="flex" style="justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
                    <h2 style="font-size: 2rem;">Your Shopping Cart</h2>
                    <button id="clear-cart-btn" class="btn btn-outline" style="border-color: var(--color-error); color: var(--color-error); padding: 0.5rem 1.25rem; font-size: 0.9rem;">
                        <i data-lucide="trash-2" style="width:16px;height:16px;"></i> Clear Cart
                    </button>
                </div>
                <div class="grid cart-grid" style="grid-template-columns: 2fr 1fr; gap: 2rem; align-items: start;">
                    <!-- Cart Items -->
                    <div class="cart-items" style="background: var(--color-bg-card); border-radius: 12px; padding: 1.5rem; border: 1px solid var(--color-border);">
                        ${items.map(item => `
                            <div class="cart-item flex" style="gap: 1.5rem; padding-bottom: 1.5rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--color-border); align-items: center;">
                                <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                                <div style="flex: 1;">
                                    <h3 style="font-size: 1.1rem; margin-bottom: 0.25rem;">${item.name}</h3>
                                    <p style="color: var(--color-text-muted); font-size: 0.9rem;">${formatNaira(item.price)} / ${item.unit}</p>
                                </div>
                                <div class="qty-controls flex" style="align-items: center; gap: 0.5rem;">
                                    <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" class="form-input cart-qty-input" style="width: 60px; padding: 0.25rem; text-align: center;">
                                </div>
                                <div style="text-align: right; min-width: 80px;">
                                    <div style="font-weight: 700; margin-bottom: 0.25rem;">${formatNaira(item.price * item.quantity)}</div>
                                    <button class="remove-item" data-id="${item.id}" style="color: var(--color-error); background: none; font-size: 0.8rem; text-decoration: underline;">Remove</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Order Summary -->
                    <div class="cart-summary" style="background: var(--color-bg-card); border-radius: 12px; padding: 1.5rem; border: 1px solid var(--color-border); position: sticky; top: 1rem;">
                        <h3 style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--color-border);">Order Summary</h3>
                        <div class="flex" style="justify-content: space-between; margin-bottom: 1rem;">
                            <span style="color: var(--color-text-muted);">Subtotal</span>
                            <span>${formatNaira(total)}</span>
                        </div>
                        <div class="flex" style="justify-content: space-between; margin-bottom: 1rem;">
                            <span style="color: var(--color-text-muted);">Shipping</span>
                            <span>Free</span>
                        </div>
                        <div class="flex" style="justify-content: space-between; margin-bottom: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--color-border); font-weight: 700; font-size: 1.25rem;">
                            <span>Total</span>
                            <span style="color: var(--color-primary);">${formatNaira(total)}</span>
                        </div>
                        <form id="checkout-form">
                            <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">Proceed to Checkout</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }

    function renderLogin() {
        mainContent.innerHTML = `
            <div class="auth-container">
                <h2 class="auth-title">Welcome Back</h2>
                <form id="login-form">
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" placeholder="you@example.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 1rem;">Login</button>
                    <p style="text-align: center; margin-top: 1.5rem; color: var(--color-text-muted);">
                        New here? <a href="#register" style="color: var(--color-primary);">Create an account</a>
                    </p>
                </form>
            </div>
        `;
    }

    function renderRegister() {
        mainContent.innerHTML = `
            <div class="auth-container">
                <h2 class="auth-title">Join CROP CONNECT</h2>
                <form id="register-form">
                    <div class="form-group">
                        <label class="form-label">Full Name</label>
                        <input type="text" class="form-input" placeholder="John Doe" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" placeholder="you@example.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 1rem;">Create Account</button>
                    <p style="text-align: center; margin-top: 1.5rem; color: var(--color-text-muted);">
                        Already have an account? <a href="#login" style="color: var(--color-primary);">Login</a>
                    </p>
                </form>
            </div>
        `;
    }


    function renderReviews() {
        mainContent.innerHTML = `
            <section class="container" style="padding: 3rem 1rem;">
                <div style="margin-bottom: 2rem;">
                    <a href="#home" style="color: var(--color-text-muted); font-size: 0.9rem;">← Back to Home</a>
                </div>
                <h1 style="font-size: 2.25rem; border-left: 4px solid var(--color-primary); padding-left: 1rem; margin-bottom: 2rem;">Customer Reviews</h1>

                <!-- Rating Gauge -->
                <div style="background: var(--color-bg-card); border-radius: 16px; padding: 2rem; border: 1px solid var(--color-border); margin-bottom: 3rem;">
                    <div class="grid" style="grid-template-columns: auto 1fr; gap: 3rem; align-items: center;">
                        <div style="text-align: center;">
                            <div style="font-size: 4.5rem; font-weight: 700; color: var(--color-primary); line-height: 1;">4.8</div>
                            <div style="margin: 0.75rem 0; font-size: 1.5rem;">${renderStars(4.8)}</div>
                            <p style="color: var(--color-text-muted); font-size: 0.9rem;">1,062 total reviews</p>
                        </div>
                        <div>
                            ${[5, 4, 3, 2, 1].map(star => {
            const percentages = { 5: 78, 4: 16, 3: 4, 2: 1, 1: 1 };
            const pct = percentages[star];
            const count = Math.round(1062 * pct / 100);
            return `
                                    <div class="flex" style="align-items: center; gap: 0.75rem; margin-bottom: 0.6rem;">
                                        <span style="color: var(--color-text-muted); font-size: 0.9rem; min-width: 20px;">${star}</span>
                                        <span style="color: #FFD700; font-size: 1rem;">★</span>
                                        <div style="flex: 1; height: 10px; background: var(--color-bg-dark); border-radius: 5px; overflow: hidden;">
                                            <div style="width: ${pct}%; height: 100%; background: linear-gradient(90deg, var(--color-primary-dark), var(--color-primary)); border-radius: 5px; transition: width 0.8s ease;"></div>
                                        </div>
                                        <span style="color: var(--color-text-muted); font-size: 0.85rem; min-width: 45px; text-align: right;">${count}</span>
                                    </div>
                                `;
        }).join('')}
                        </div>
                    </div>
                </div>

                <!-- All Reviews -->
                <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                    ${REVIEWS_DATA.map(review => `
                        <div class="review-card" style="background: var(--color-bg-card); border-radius: 12px; padding: 1.75rem; border: 1px solid var(--color-border); transition: var(--transition-normal);">
                            <div class="flex" style="justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
                                <div class="flex" style="align-items: center; gap: 1rem;">
                                    <div style="width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary)); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1rem; color: white;">${review.avatar}</div>
                                    <div>
                                        <div style="font-weight: 600; font-size: 1.05rem;">${review.name}</div>
                                        <div style="font-size: 0.85rem; color: var(--color-text-muted);">${review.date}</div>
                                    </div>
                                </div>
                                <div>
                                    <div>${renderStars(review.rating)}</div>
                                    <div style="font-size: 0.8rem; color: var(--color-text-muted); text-align: right;">Purchased: ${review.product}</div>
                                </div>
                            </div>
                            <p style="color: #ddd; font-size: 1rem; line-height: 1.6;">${review.comment}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function renderFarmerProgram() {
        mainContent.innerHTML = `
            <section class="container" style="padding: 5rem 1rem;">
                <div style="text-align: center; margin-bottom: 4rem;">
                    <h1 style="font-size: 3rem; margin-bottom: 1.5rem;">Grow Your Business With <span style="color: var(--color-primary);">CROP CONNECT</span></h1>
                    <p style="font-size: 1.25rem; color: var(--color-text-muted); max-width: 700px; margin: 0 auto;">
                        Join our community of local producers and reach thousands of customers who value quality and sustainability.
                    </p>
                </div>

                <!-- Pricing Tiers -->
                <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 5rem;">
                    <!-- Basic Tier -->
                    <div style="background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: 20px; padding: 3rem 2rem; text-align: center; transition: var(--transition-normal);" class="feature-card">
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">Basic</h3>
                        <div style="font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem;">₦50,000<span style="font-size: 1rem; color: var(--color-text-muted);">/mo</span></div>
                        <ul style="text-align: left; margin-bottom: 2.5rem; color: var(--color-text-muted);">
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Up to 10 products</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Standard listing</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Basic analytics</li>
                        </ul>
                        <button class="btn btn-outline join-tier-btn" data-tier="basic" style="width: 100%; justify-content: center;">Start Basic</button>
                    </div>

                    <!-- Pro Tier -->
                    <div style="background: var(--color-bg-card); border: 2px solid var(--color-primary); border-radius: 20px; padding: 3rem 2rem; text-align: center; transform: scale(1.05); position: relative; box-shadow: 0 8px 32px rgba(76, 175, 80, 0.1);" class="feature-card">
                        <span style="position: absolute; top: -15px; left: 50%; transform: translateX(-50%); background: var(--color-primary); color: white; padding: 0.25rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">MOST POPULAR</span>
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">Professional</h3>
                        <div style="font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem;">₦120,000<span style="font-size: 1rem; color: var(--color-text-muted);">/mo</span></div>
                        <ul style="text-align: left; margin-bottom: 2.5rem; color: var(--color-text-main);">
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Unlimited products</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Featured placement</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Advanced analytics</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Priority support</li>
                        </ul>
                        <button class="btn btn-primary join-tier-btn" data-tier="professional" style="width: 100%; justify-content: center;">Join Professional</button>
                    </div>

                    <!-- Premium Tier -->
                    <div style="background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: 20px; padding: 3rem 2rem; text-align: center; transition: var(--transition-normal);" class="feature-card">
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">Enterprise</h3>
                        <div style="font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem;">₦300,000<span style="font-size: 1rem; color: var(--color-text-muted);">/mo</span></div>
                        <ul style="text-align: left; margin-bottom: 2.5rem; color: var(--color-text-muted);">
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> White-label storefront</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Logistics integration</li>
                            <li style="margin-bottom: 0.75rem;"><i data-lucide="check" style="color: var(--color-primary); width: 18px; vertical-align: middle;"></i> Dedicated account manager</li>
                        </ul>
                        <button class="btn btn-outline join-tier-btn" data-tier="enterprise" style="width: 100%; justify-content: center;">Contact Us</button>
                    </div>
                </div>

                <!-- Conditions -->
                <div style="background: rgba(76, 175, 80, 0.05); border-radius: 24px; padding: 4rem; border: 1px solid rgba(76, 175, 80, 0.1); margin-bottom: 5rem;">
                    <h2 style="font-size: 2rem; margin-bottom: 3rem; text-align: center;">Producer Requirements</h2>
                    <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 3rem;">
                        <div style="text-align: center;">
                            <div style="width: 60px; height: 60px; background: rgba(76, 175, 80, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <i data-lucide="shield-check" style="color: var(--color-primary);"></i>
                            </div>
                            <h4 style="margin-bottom: 1rem;">Quality Standards</h4>
                            <p style="color: var(--color-text-muted); font-size: 0.95rem;">All products must meet our strictly enforced organic and hormone-free standards.</p>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 60px; height: 60px; background: rgba(76, 175, 80, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <i data-lucide="map-pin" style="color: var(--color-primary);"></i>
                            </div>
                            <h4 style="margin-bottom: 1rem;">Local Sourcing</h4>
                            <p style="color: var(--color-text-muted); font-size: 0.95rem;">We prioritize farmers located within a 150-mile radius of our distribution centers.</p>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 60px; height: 60px; background: rgba(76, 175, 80, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <i data-lucide="truck" style="color: var(--color-primary);"></i>
                            </div>
                            <h4 style="margin-bottom: 1rem;">Freshness Promise</h4>
                            <p style="color: var(--color-text-muted); font-size: 0.95rem;">Products must be harvested or produced no more than 48 hours before delivery.</p>
                        </div>
                    </div>
                </div>

                <!-- Application Form -->
                <div id="application-anch" style="max-width: 800px; margin: 0 auto; background: var(--color-bg-card); border-radius: 20px; padding: 3rem; border: 1px solid var(--color-border);">
                    <div style="text-align: center; margin-bottom: 2.5rem;">
                        <h2 style="font-size: 2.25rem; margin-bottom: 1rem;">Join the Network</h2>
                        <p style="color: var(--color-text-muted);">Fill out the form below to apply. Our team will review your application within 2-3 business days.</p>
                    </div>

                    <form id="farmer-application-form">
                        <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Farm / Business Name</label>
                                <input type="text" name="farmName" class="form-input" placeholder="e.g. Green Valley Organics" required>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Contact Person</label>
                                <input type="text" name="contactName" class="form-input" placeholder="Full Name" required>
                            </div>
                        </div>

                        <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Email Address</label>
                                <input type="email" name="email" class="form-input" placeholder="contact@farm.com" required>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Phone Number</label>
                                <input type="tel" name="phone" class="form-input" placeholder="(555) 123-4567" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Farm Address</label>
                            <input type="text" name="address" class="form-input" placeholder="Street, City, State, Zip" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Brief Description of Products</label>
                            <textarea name="description" class="form-input" rows="4" placeholder="Tell us about what you grow or produce..." style="resize: vertical;" required></textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Interested Plan</label>
                            <select name="plan" id="plan-select" class="form-input" style="cursor: pointer;">
                                <option value="basic">Basic (₦50,000/mo)</option>
                                <option value="professional">Professional (₦120,000/mo)</option>
                                <option value="enterprise">Enterprise (₦300,000/mo)</option>
                            </select>
                        </div>

                        <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; font-size: 1.1rem; margin-top: 1rem;">Submit Application</button>
                    </form>
                </div>
            </section>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    function renderCheckout(total) {
        const regions = {
            'Lagos': ['Ikeja City Mall', 'Lekki Phase 1 - Admiralty Way', 'Yaba - Tejuosho Market', 'Festac Town - 1st Avenue'],
            'Abuja': ['Wuse II - Aminu Kano Crescent', 'Gwarinpa - 3rd Avenue', 'Maitama - Farmers Market'],
            'Rivers': ['Port Harcourt - GRA Phase 2', 'Obio-Akpor - Rumuola', 'Eleme Junction'],
            'Kano': ['Kano City - Sabon Gari', 'Tarauni', 'Nassarawa'],
            'Oyo': ['Ibadan - Bodija Market', 'Ring Road - Shoprite', 'Dugbe'],
            'Enugu': ['Enugu - Polo Park Mall', 'Ogui Road', 'Independence Layout']
        };

        const regionOptions = Object.keys(regions).map(r => `<option value="${r}">${r}</option>`).join('');

        mainContent.innerHTML = `
            <div class="container" style="padding: 4rem 1rem; max-width: 600px; margin: 0 auto;">
                <div style="margin-bottom: 2rem;">
                    <a href="#cart" style="color: var(--color-text-muted); font-size: 0.9rem;">← Back to Cart</a>
                </div>
                <h2 style="font-size: 2.5rem; margin-bottom: 0.5rem; text-align: center;">Pickup Details</h2>
                <p style="text-align: center; color: var(--color-text-muted); margin-bottom: 2.5rem;">Select a convenient location in Nigeria to pick up your order.</p>
                
                <div style="background: var(--color-bg-card); border-radius: 16px; padding: 2.5rem; border: 1px solid var(--color-border); box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                    <form id="final-checkout-form">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" placeholder="Enter your full name" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" placeholder="e.g. 08012345678" required>
                        </div>
                        
                        <div class="form-group" style="margin-top: 1.5rem;">
                            <label class="form-label">Select Region (Nigeria)</label>
                            <select id="region-select" class="form-input" style="cursor: pointer;" required>
                                <option value="" disabled selected>Choose your region...</option>
                                ${regionOptions}
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Select Pickup Point</label>
                            <select id="pickup-select" class="form-input" style="cursor: pointer;" required disabled>
                                <option value="" disabled selected>Please select a region first...</option>
                            </select>
                        </div>

                        <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--color-border);">
                            <div class="flex" style="justify-content: space-between; font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">
                                <span>Total to Pay (On Pickup)</span>
                                <span style="color: var(--color-primary);">${formatNaira(total)}</span>
                            </div>
                            <p style="color: var(--color-text-muted); font-size: 0.85rem; text-align: right; margin-bottom: 1.5rem;">Payment will be collected at the pickup point.</p>
                            
                            <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; font-size: 1.15rem; padding: 1rem;">Confirm Order</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        const regionSelect = document.getElementById('region-select');
        const pickupSelect = document.getElementById('pickup-select');

        if (regionSelect && pickupSelect) {
            regionSelect.addEventListener('change', (e) => {
                const selectedRegion = e.target.value;
                const points = regions[selectedRegion] || [];

                pickupSelect.innerHTML = '<option value="" disabled selected>Choose a pickup point...</option>' +
                    points.map(p => `<option value="${p}">${p}</option>`).join('');

                pickupSelect.disabled = points.length === 0;
            });
        }
    }

    function updateAuth(user) {
        renderHeader(user);
        renderFooter(); // Re-render to ensure footer stays at bottom
    }

    function updateCartCount(count) {
        const badge = document.getElementById('cart-count');
        if (badge) badge.textContent = count;
        const badgeDesktop = document.getElementById('cart-count-desktop');
        if (badgeDesktop) badgeDesktop.textContent = count;
    }

    function showToast(message) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
    }

    return {
        renderHome,
        renderShop,
        renderCart,
        renderLogin,
        renderRegister,
        renderReviews,
        renderFarmerProgram,
        renderCheckout,
        updateAuth,
        updateCartCount,
        showToast
    };
}
