/* THE DUONG'S FLORIST CONFIG */

// 1. Data Source
const products = [
    { id: 1, cat: 'sinh-nhat', name: "Hồng Juliet Tiệc Trà", price: 550000, img: "images/hoa-hong-juliet-1.jpg", desc: "Vẻ đẹp cổ điển quý phái cho những bữa tiệc trà chiều." },
    { id: 2, cat: 'khai-truong', name: "Kệ Hoa Đắc Lộc", price: 1800000, img: "images/hoa-chuc-mung-g-4270.jpg", desc: "Biểu tượng của sự thịnh vượng và may mắn kinh doanh." },
    { id: 3, cat: 'tinh-yeu', name: "Red Velvet Love", price: 650000, img: "images/hoa-hong-red-lace-kobetaroses_205f23eb4b7a4079b3a3d1dbc4a8461f_master.png", desc: "Tình yêu nồng cháy được gói gọn trong sắc đỏ nhung." },
    { id: 4, cat: 'sinh-nhat', name: "Nắng Hạ Vàng", price: 420000, img: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=600", desc: "Mang ánh nắng rực rỡ và niềm vui đến người nhận." },
    { id: 5, cat: 'tinh-yeu', name: "Tulip Mối Tình Đầu", price: 890000, img: "images/hoa-tulip-1-min.webp", desc: "Sự tinh khôi và e ấp như mối tình đầu tiên." },
    { id: 6, cat: 'khai-truong', name: "Đại Cát Đại Lợi", price: 2500000, img: "images/photo-1738031214669-17380312177951050671174-1738048070490-17380480722891083054284.webp", desc: "Kệ hoa 2 tầng sang trọng bậc nhất." },
    { id: 7, cat: 'sinh-nhat', name: "Cẩm Tú Cầu Pastel", price: 580000, img: "https://images.unsplash.com/photo-1502736842968-bcaab72d0700?w=600", desc: "Sắc xanh dịu mát xoa dịu mọi tâm hồn." },
    { id: 8, cat: 'tinh-yeu', name: "Hộp Hoa Trao Duyên", price: 750000, img: "images/be-trap-1749461735.jpg", desc: "Thiết kế hộp tinh tế, hiện đại và lãng mạn." },
    { id: 9, cat: 'sinh-nhat', name: "Bó Hoa Hướng Dương", price: 350000, img: "images/bo-hoa-cuoi-bang-huong-duong.png", desc: "Luôn hướng về phía mặt trời, mang lại năng lượng tích cực." },
    { id: 10, cat: 'khai-truong', name: "Lẵng Hoa Phát Tài", price: 1200000, img: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=600", desc: "Chúc gia chủ phát tài phát lộc, vạn sự như ý." },
    { id: 11, cat: 'tinh-yeu', name: "Sweet Rose Box", price: 950000, img: "https://images.unsplash.com/photo-1487035242901-d419a42d17af?w=600", desc: "Hộp hoa hồng ngọt ngào dành tặng người thương." },
    { id: 12, cat: 'sinh-nhat', name: "Vườn Xuân", price: 480000, img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600", desc: "Sự kết hợp tươi trẻ của các loài hoa mùa xuân." },
    { id: 13, cat: 'khai-truong', name: "Hồng Môn May Mắn", price: 850000, img: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600", desc: "Sắc đỏ hồng môn mang lại may mắn cho khởi đầu mới." },
    { id: 14, cat: 'tinh-yeu', name: "Forever Love", price: 1500000, img: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=600", desc: "Bó hoa hồng đỏ classic, biểu tượng của tình yêu vĩnh cửu." },
    { id: 15, cat: 'sinh-nhat', name: "Baby Breath Pure", price: 300000, img: "images/Babys-Breath-1.webp", desc: "Bó hoa baby trắng tinh khôi, nhẹ nhàng như mây." },
    { id: 16, cat: 'khai-truong', name: "Lan Hồ Điệp 3 Cành", price: 1100000, img: "images/IMG_8126_800x800.png", desc: "Vẻ đẹp sang trọng, đẳng cấp và bền lâu." },
    { id: 17, cat: 'tinh-yeu', name: "Peony Dream", price: 1250000, img: "images/peonies-Square.webp", desc: "Hoa mẫu đơn kiêu sa, giấc mơ của mọi cô gái." },
    { id: 18, cat: 'sinh-nhat', name: "Mix Greenery", price: 400000, img: "images/IMG_8601.webp", desc: "Phong cách xanh mát, tự nhiên và phóng khoáng." }
];

// 2. State Management
let state = {
    cart: JSON.parse(localStorage.getItem('bloom_cart')) || [],
    filter: 'all',
    search: ''
};

// 3. Core Functions
const formatMoney = (n) => n.toLocaleString('vi-VN') + 'đ';

const saveCart = () => {
    localStorage.setItem('bloom_cart', JSON.stringify(state.cart));
    updateCartUI();
};

const showToast = (msg) => {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
};

// 4. Render Logic
const renderProducts = () => {
    const grid = document.getElementById('product-list');
    let filtered = products;

    // Filter by Category
    if (state.filter !== 'all') {
        filtered = filtered.filter(p => p.cat === state.filter);
    }

    // Filter by Search
    if (state.search.trim() !== '') {
        const keyword = state.search.toLowerCase().trim();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(keyword));
    }

    // Show Empty State
    if (filtered.length === 0) {
        grid.innerHTML = `<div style="text-align: center; grid-column: 1 / -1; padding: 40px; color: var(--gray);">
            <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
            <p>Không tìm thấy sản phẩm nào phù hợp.</p>
        </div>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card group" onclick="openProductModal(${p.id})">
            <div class="card-img">
                <img src="${p.img}" alt="${p.name}" loading="lazy">
                <div class="card-actions">
                    <button class="action-btn" onclick="event.stopPropagation(); addToCart(${p.id})">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                    <button class="action-btn" onclick="event.stopPropagation(); openProductModal(${p.id})">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="card-info">
                <div class="card-cat">${p.cat.replace('-', ' ')}</div>
                <h3 class="card-title">${p.name}</h3>
                <div class="card-price">${formatMoney(p.price)}</div>
            </div>
        </div>
    `).join('');
};

const updateCartUI = () => {
    const count = document.getElementById('cart-badge');
    const countHeader = document.getElementById('cart-count-header');
    const list = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    // Update Counts
    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    count.innerText = totalItems;
    countHeader.innerText = totalItems;

    // Render List
    if (state.cart.length === 0) {
        list.innerHTML = `<div style="text-align:center; color:#94a3b8; margin-top:50px;">
            <i class="fa-solid fa-basket-shopping" style="font-size:3rem; margin-bottom:10px;"></i>
            <p>Chưa có sản phẩm nào</p>
        </div>`;
        totalEl.innerText = '0đ';
        return;
    }

    list.innerHTML = state.cart.map((item, idx) => `
        <div class="cart-item">
            <img src="${item.img}">
            <div class="cart-item-details">
                <div style="font-weight:bold; font-size:0.9rem;">${item.name}</div>
                <div style="color:var(--primary); font-weight:600; font-size:0.85rem;">${formatMoney(item.price)}</div>
                <div style="display:flex; align-items:center; gap:10px; margin-top:5px;">
                    <button onclick="updateQty(${idx}, -1)" style="padding:2px 8px; background:#f1f5f9; border-radius:4px;">-</button>
                    <span style="font-size:0.9rem;">${item.qty}</span>
                    <button onclick="updateQty(${idx}, 1)" style="padding:2px 8px; background:#f1f5f9; border-radius:4px;">+</button>
                    <button onclick="removeItem(${idx})" style="margin-left:auto; color:#ef4444;"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    // Update Total
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    totalEl.innerText = formatMoney(total);
};

// 5. Actions
const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const existing = state.cart.find(i => i.id === id);

    if (existing) {
        existing.qty++;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }

    saveCart();
    showToast(`Đã thêm "${product.name}" vào giỏ`);

    // Open cart if not open
    const overlay = document.getElementById('cart-overlay');
    if (!overlay.classList.contains('open')) toggleCart();
};

const updateQty = (idx, change) => {
    state.cart[idx].qty += change;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveCart();
};

const removeItem = (idx) => {
    state.cart.splice(idx, 1);
    saveCart();
};

// 6. UI Interactions
const toggleCart = () => {
    document.getElementById('cart-overlay').classList.toggle('open');
};

const openProductModal = (id) => {
    const p = products.find(x => x.id === id);
    document.getElementById('modal-img').src = p.img;
    document.getElementById('modal-title').innerText = p.name;
    document.getElementById('modal-price').innerText = formatMoney(p.price);
    document.getElementById('modal-desc').innerText = p.desc;
    document.getElementById('modal-add-btn').onclick = () => {
        addToCart(id);
        closeModal('product-modal');
    };
    document.getElementById('product-modal').classList.add('open');
};

const closeModal = (id) => {
    document.getElementById(id).classList.remove('open');
};

const toggleSearch = () => {
    const bar = document.getElementById('search-bar');
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) document.getElementById('search-input').focus();
};

const openCheckout = () => {
    if (state.cart.length === 0) return showToast("Giỏ hàng trống!");
    toggleCart(); // Close cart

    const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    // Update QR
    document.getElementById('qr-code').src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=THANH-TOAN-SHOP-HOA-${total}`;

    // Reset to default (QR)
    selectPayment('qr');
    document.getElementById('checkout-modal').classList.add('open');
};

const selectPayment = (type) => {
    // UI Tabs
    document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
    event.currentTarget.classList.add('active'); // currentTarget catches the div with onclick

    // UI Content
    document.querySelectorAll('.payment-details').forEach(d => d.classList.remove('active'));
    document.getElementById(`pay-${type}`).classList.add('active');
};

const finishOrder = () => {
    closeModal('checkout-modal');
    state.cart = [];
    saveCart();
    alert("Cảm ơn bạn đã đặt hàng! Nhân viên sẽ gọi lại trong 5 phút.");
};

// 7. Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Add active class
            e.target.classList.add('active');
            // Filter
            state.filter = e.target.dataset.filter;
            renderProducts();
        });
    });

    // Search Input Listener
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderProducts();
    });

    // Sticky Header Effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
        else header.style.boxShadow = "none";
    });
});
