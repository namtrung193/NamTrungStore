// Dữ liệu sản phẩm (Có thêm thuộc tính brand để lọc)
const products = [
    { 
        id: 1, brand: "nike", name: "Nike Air Force 1 '07 White", 
        price: 2900000, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
        id: 2, brand: "adidas", name: "Adidas Ultraboost 22 Running", 
        price: 4500000, img: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
        id: 3, brand: "nike", name: "Nike Dunk Low Panda Black White", 
        price: 3200000, img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
        id: 4, brand: "adidas", name: "Adidas Forum Low Classic", 
        price: 2500000, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
        id: 5, brand: "jordan", name: "Air Jordan 1 Retro High OG", 
        price: 5800000, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
        id: 6, brand: "jordan", name: "Air Jordan 4 Military Black", 
        price: 7500000, img: "https://images.unsplash.com/photo-1597043530274-06786c5f7e75?q=80&w=1000&auto=format&fit=crop" 
    }
];

let cart = [];
let currentDetailQty = 1;

// 1. Hàm định dạng tiền
function formatPrice(num) {
    return num.toLocaleString('vi-VN') + 'đ';
}

// 2. Hàm lọc sản phẩm (Chức năng bạn cần nhất)
function filterProducts(brand) {
    // Hiện trang chủ nếu đang ở trang chi tiết
    showPage('home');

    // Cập nhật giao diện menu active
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
        if(item.textContent.toLowerCase() === brand) item.classList.add('active');
        if(brand === 'all' && item.textContent === 'Trang Chủ') item.classList.add('active');
    });

    // Cập nhật tiêu đề danh mục
    const categoryTitle = document.getElementById('category-title');
    categoryTitle.textContent = brand === 'all' ? "Tất Cả Sản Phẩm" : "Giày " + brand.toUpperCase();

    // Lọc mảng sản phẩm
    const filtered = brand === 'all' ? products : products.filter(p => p.brand === brand);
    
    // Render lại danh sách
    renderProducts(filtered);
}

// 3. Hàm hiển thị sản phẩm
function renderProducts(dataList) {
    const container = document.getElementById('products-container');
    container.innerHTML = dataList.map(product => `
        <div class="product-card" onclick="openProductDetail(${product.id})">
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}, 1, event)">
                    Thêm giỏ hàng
                </button>
            </div>
        </div>
    `).join('');
}

// 4. Chuyển đổi trang
function showPage(page) {
    if (page === 'home') {
        document.getElementById('home-page').style.display = 'block';
        document.getElementById('product-detail-page').style.display = 'none';
    } else {
        document.getElementById('home-page').style.display = 'none';
        document.getElementById('product-detail-page').style.display = 'block';
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// 5. Mở chi tiết sản phẩm
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('detail-title').textContent = product.name;
    document.getElementById('detail-price').textContent = formatPrice(product.price);
    document.getElementById('detail-img').src = product.img;
    currentDetailQty = 1;
    document.getElementById('quantity-val').textContent = currentDetailQty;

    document.getElementById('detail-add-btn').onclick = () => addToCart(product.id, currentDetailQty);
    showPage('detail');
}

// 6. Xử lý giỏ hàng
function addToCart(productId, qty, event) {
    if (event) event.stopPropagation();
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }
    updateCartUI();
    alert("Đã thêm vào giỏ hàng!");
}

function updateCartUI() {
    const cartCountEl = document.getElementById('cart-count');
    const miniCartList = document.getElementById('mini-cart-list');
    const miniCartTotal = document.getElementById('mini-cart-total');
    
    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCountEl.textContent = totalQty;

    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    miniCartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        miniCartList.innerHTML = '<p style="text-align:center; color:#999; padding: 20px 0;">Trống</p>';
    } else {
        miniCartList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${formatPrice(item.price)} x ${item.quantity}</p>
                </div>
            </div>
        `).join('');
    }
}

function toggleMiniCart(event) {
    event.stopPropagation();
    document.getElementById('mini-cart').classList.toggle('active');
}

function updateDetailQty(val) {
    currentDetailQty += val;
    if (currentDetailQty < 1) currentDetailQty = 1;
    document.getElementById('quantity-val').textContent = currentDetailQty;
}

// Khi tải trang lần đầu
window.onload = () => renderProducts(products);
// Đóng giỏ hàng khi bấm ra ngoài
window.onclick = () => document.getElementById('mini-cart').classList.remove('active');