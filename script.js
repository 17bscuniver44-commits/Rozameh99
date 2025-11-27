let currentLang = 'ar';
let currentCurrency = 'dinar';
let cart = [];

const translations = {
    ar: {
        langBtn: 'English',
        navHome: 'الرئيسية',
        navWomen: 'ملابس نسائية',
        navBeauty: 'مستحضرات تجميل',
        navOffers: 'العروض',
        navAbout: 'من نحن',
        navContact: 'اتصل بنا',
        heroTitle: 'روزاليا مه - الأناقة والجمال',
        heroSubtitle: 'اكتشفي مجموعتنا الفاخرة من الملابس النسائية ومستحضرات التجميل',
        heroBtn: 'تسوقي الآن',
        tabAll: 'الكل',
        tabClothes: 'ملابس',
        tabBeauty: 'تجميل',
        productsTitle: 'منتجاتنا المميزة',
        cartTitle: 'سلة التسوق',
        emptyCart: 'سلة التسوق فارغة',
        totalLabel: 'المجموع:',
        checkoutBtn: 'إتمام الطلب',
        addToCart: 'أضف للسلة',
        remove: 'حذف',
        footerAbout: 'عن روزاليا مه',
        footerDesc: 'متجرك الموثوق للأزياء النسائية الفاخرة ومستحضرات التجميل العالمية',
        footerLinks: 'روابط سريعة',
        footerPrivacy: 'سياسة الخصوصية',
        footerTerms: 'الشروط والأحكام',
        footerShipping: 'الشحن والتوصيل',
        footerContact: 'تواصل معنا',
        footerLocation: 'الموقع',
        footerRights: 'جميع الحقوق محفوظة'
    },
    en: {
        langBtn: 'العربية',
        navHome: 'Home',
        navWomen: "Women's Clothing",
        navBeauty: 'Beauty Products',
        navOffers: 'Offers',
        navAbout: 'About Us',
        navContact: 'Contact',
        heroTitle: 'Rozalia meh - Elegance & Beauty',
        heroSubtitle: "Discover our luxury collection of women's fashion and beauty products",
        heroBtn: 'Shop Now',
        tabAll: 'All',
        tabClothes: 'Clothing',
        tabBeauty: 'Beauty',
        productsTitle: 'Our Featured Products',
        cartTitle: 'Shopping Cart',
        emptyCart: 'Your cart is empty',
        totalLabel: 'Total:',
        checkoutBtn: 'Checkout',
        addToCart: 'Add to Cart',
        remove: 'Remove',
        footerAbout: 'About Rozalia meh',
        footerDesc: "Your trusted store for luxury women's fashion and international beauty products",
        footerLinks: 'Quick Links',
        footerPrivacy: 'Privacy Policy',
        footerTerms: 'Terms & Conditions',
        footerShipping: 'Shipping & Delivery',
        footerContact: 'Contact Us',
        footerLocation: 'Location',
        footerRights: 'All Rights Reserved'
    }
};

const products = [
    {id: 1, name: {ar: 'فستان سهرة فاخر', en: 'Luxury Evening Dress'}, desc: {ar: 'فستان أنيق بتصميم عصري', en: 'Elegant dress with modern design'}, price: {dinar: 85, dollar: 275}, category: 'clothes', emoji: '👗', badge: {ar: 'جديد', en: 'New'}},
    {id: 2, name: {ar: 'عطر فرنسي راقي', en: 'French Luxury Perfume'}, desc: {ar: 'عطر فاخر برائحة مميزة', en: 'Premium fragrance with unique scent'}, price: {dinar: 120, dollar: 390}, category: 'beauty', emoji: '🌸', badge: {ar: 'الأكثر مبيعاً', en: 'Best Seller'}},
    {id: 3, name: {ar: 'حقيبة يد جلدية', en: 'Leather Handbag'}, desc: {ar: 'حقيبة جلد طبيعي فاخرة', en: 'Luxury genuine leather bag'}, price: {dinar: 95, dollar: 310}, category: 'clothes', emoji: '👜', badge: {ar: 'عرض', en: 'Sale'}},
    {id: 4, name: {ar: 'مجموعة مكياج كاملة', en: 'Complete Makeup Set'}, desc: {ar: 'طقم مكياج احترافي', en: 'Professional makeup kit'}, price: {dinar: 150, dollar: 485}, category: 'beauty', emoji: '💄', badge: {ar: 'حصري', en: 'Exclusive'}},
    {id: 5, name: {ar: 'بلوزة حريرية', en: 'Silk Blouse'}, desc: {ar: 'بلوزة حرير طبيعي فاخرة', en: 'Luxury natural silk blouse'}, price: {dinar: 65, dollar: 210}, category: 'clothes', emoji: '👚', badge: {ar: 'جديد', en: 'New'}},
    {id: 6, name: {ar: 'كريم العناية بالبشرة', en: 'Skincare Cream'}, desc: {ar: 'كريم مغذي للبشرة', en: 'Nourishing skin cream'}, price: {dinar: 45, dollar: 145}, category: 'beauty', emoji: '✨', badge: {ar: 'مميز', en: 'Featured'}},
    {id: 7, name: {ar: 'معطف شتوي أنيق', en: 'Elegant Winter Coat'}, desc: {ar: 'معطف دافئ بتصميم راقي', en: 'Warm coat with elegant design'}, price: {dinar: 175, dollar: 565}, category: 'clothes', emoji: '🧥', badge: {ar: 'عرض', en: 'Sale'}},
    {id: 8, name: {ar: 'مجموعة عناية الشعر', en: 'Hair Care Set'}, desc: {ar: 'طقم عناية متكامل للشعر', en: 'Complete hair care kit'}, price: {dinar: 80, dollar: 260}, category: 'beauty', emoji: '💆‍♀️', badge: {ar: 'الأكثر مبيعاً', en: 'Best Seller'}}
];

function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    grid.innerHTML = filtered.map(product => `<div class="product-card" data-category="${product.category}"><div class="product-image">${product.emoji}<div class="product-badge">${product.badge[currentLang]}</div></div><div class="product-info"><div class="product-name">${product.name[currentLang]}</div><div class="product-desc">${product.desc[currentLang]}</div><div class="product-price"><span class="price">${formatPrice(product.price[currentCurrency])}</span></div><button class="add-to-cart" onclick="addToCart(${product.id})">${translations[currentLang].addToCart}</button></div></div>`).join('');
}

function formatPrice(price) {
    return currentCurrency === 'dinar' ? `${price} د.ع` : `$${price}`;
}

function filterProducts(category) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    renderProducts(category);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const totalAmount = document.getElementById('totalAmount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart"><div class="empty-cart-icon">🛒</div><p>${translations[currentLang].emptyCart}</p></div>`;
        cartTotal.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `<div class="cart-item"><div class="cart-item-image">${item.emoji}</div><div class="cart-item-details"><div class="cart-item-name">${item.name[currentLang]}</div><div class="cart-item-price">${formatPrice(item.price[currentCurrency])} × ${item.quantity}</div><button class="remove-item" onclick="removeFromCart(${item.id})">${translations[currentLang].remove}</button></div></div>`).join('');
        const total = cart.reduce((sum, item) => sum + (item.price[currentCurrency] * item.quantity), 0);
        totalAmount.textContent = formatPrice(total);
        cartTotal.style.display = 'block';
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    sidebar.classList.toggle('open');
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    updateLanguage();
    renderProducts();
    updateCart();
}

function toggleCurrency() {
    currentCurrency = currentCurrency === 'dinar' ? 'dollar' : 'dinar';
    document.getElementById('currencyBtn').textContent = currentCurrency === 'dinar' ? '$' : 'د.ع';
    renderProducts();
    updateCart();
}

function updateLanguage() {
    const t = translations[currentLang];
    document.getElementById('langBtn').textContent = t.langBtn;
    document.getElementById('nav-home').textContent = t.navHome;
    document.getElementById('nav-women').textContent = t.navWomen;
    document.getElementById('nav-beauty').textContent = t.navBeauty;
    document.getElementById('nav-offers').textContent = t.navOffers;
    document.getElementById('nav-about').textContent = t.navAbout;
    document.getElementById('nav-contact').textContent = t.navContact;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-subtitle').textContent = t.heroSubtitle;
    document.getElementById('hero-btn').textContent = t.heroBtn;
    document.getElementById('tab-all').textContent = t.tabAll;
    document.getElementById('tab-clothes').textContent = t.tabClothes;
    document.getElementById('tab-beauty').textContent = t.tabBeauty;
    document.getElementById('products-title').textContent = t.productsTitle;
    document.getElementById('cart-title').textContent = t.cartTitle;
    document.getElementById('empty-cart-msg').textContent = t.emptyCart;
    document.getElementById('total-label').textContent = t.totalLabel;
    document.getElementById('checkout-btn').textContent = t.checkoutBtn;
    document.getElementById('footer-about').textContent = t.footerAbout;
    document.getElementById('footer-desc').textContent = t.footerDesc;
    document.getElementById('footer-links').textContent = t.footerLinks;
    document.getElementById('footer-privacy').textContent = t.footerPrivacy;
    document.getElementById('footer-terms').textContent = t.footerTerms;
    document.getElementById('footer-shipping').textContent = t.footerShipping;
    document.getElementById('footer-contact').textContent = t.footerContact;
    document.getElementById('footer-location').textContent = t.footerLocation;
    document.getElementById('footer-rights').textContent = t.footerRights;
}

function checkout() {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + (item.price[currentCurrency] * item.quantity), 0);
    const message = currentLang === 'ar' ? `شكراً لطلبك! المجموع: ${formatPrice(total)}
سيتم التواصل معك قريباً.` : `Thank you for your order! Total: ${formatPrice(total)}
We'll contact you soon.`;
    alert(message);
    cart = [];
    updateCart();
    toggleCart();
}

renderProducts();
updateCart();