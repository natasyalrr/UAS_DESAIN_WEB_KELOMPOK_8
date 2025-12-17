// File: js/script.js (Fungsionalitas Utama Website KYNNA - VERSI FINAL TERKONEKSI)

// PENTING: File ini membutuhkan jQuery (pastikan dimuat sebelum file ini di HTML)

// =================================================================
// DATA PRODUK (Source of Truth) & KATEGORI - DENGAN SOLD & STOCK
// =================================================================

const PRODUCTS = [
    { id: 'p1', name: 'Premium Plisket Skirt', price: 215000, category: 'Rok', imageClass: 'placeholder-img-rok', description: 'Rok panjang plisket premium, elegan dan nyaman untuk berbagai acara.', variants: [{color: 'Black', size: 'All Size'}], sold: 127, stock: 45 },
    { id: 'p2', name: 'Oversize T-Shirt White', price: 120000, category: 'Baju', imageClass: 'placeholder-img-baju', description: 'Kaos katun premium oversized, cocok untuk gaya kasual.', variants: [{color: 'White', size: 'S, M, L, XL'}], sold: 234, stock: 89 },
    { id: 'p3', name: 'Basic Jilbab Segiempat Voal', price: 55000, category: 'Jilbab', imageClass: 'placeholder-img-jilbab', description: 'Jilbab segiempat bahan voal, mudah dibentuk.', variants: [{color: 'Milo', size: '115x115cm'}], sold: 512, stock: 156 },
    { id: 'p4', name: 'Denim Wide Leg Pants', price: 250000, category: 'Celana', imageClass: 'placeholder-img-celana', description: 'Celana jeans model wide leg, nyaman dan modis.', variants: [{color: 'Light Blue', size: 'S, M, L, XL'}, {color: 'Dark Blue', size: 'S, M, L'}], sold: 89, stock: 32 },
    { id: 'p5', name: 'Cardigan Rajut Oversize', price: 185000, category: 'Outer', imageClass: 'placeholder-img-outer', description: 'Cardigan rajut tebal, sangat cocok untuk luaran harian.', variants: [{color: 'Cream', size: 'All Size'}, {color: 'Grey', size: 'All Size'}], sold: 156, stock: 67 },
    { id: 'p6', name: 'Crop Top Premium', price: 95000, category: 'Atasan', imageClass: 'placeholder-img-atasan', description: 'Atasan crop top berbahan adem, desain simple dan stylish.', variants: [{color: 'Black', size: 'S, M, L'}, {color: 'White', size: 'S, M, L'}, {color: 'Milo', size: 'S, M, L'}], sold: 301, stock: 78 },
    { id: 'p7', name: 'Luxury Scarf Motif KYNNA', price: 145000, category: 'Jilbab', imageClass: 'placeholder-img-jilbab', description: 'Scarf eksklusif dengan motif khas KYNNA, material premium.', variants: [{color: 'Gold Motif', size: '115x115cm'}, {color: 'Silver Motif', size: '115x115cm'}], sold: 78, stock: 28 },
    { id: 'p8', name: 'Kemeja Katun Basic', price: 165000, category: 'Baju', imageClass: 'placeholder-img-baju', description: 'Kemeja katun standar, pilihan serbaguna untuk formal atau kasual.', variants: [{color: 'White', size: 'S, M, L, XL'}, {color: 'Black', size: 'S, M, L'}], sold: 198, stock: 54 },
];

// =================================================================
// FUNGSI UTAMA RENDERING PRODUK (DENGAN SOLD & STOCK)
// =================================================================

/**
 * Membuat dan mengembalikan HTML card produk (SUDAH TERMASUK STOK & TERJUAL).
 */
function renderProductCard(product) {
    const stockStatus = product.stock <= 0 ? 'Habis' : `${product.stock} Tersisa`;
    const stockClass = product.stock <= 0 ? 'text-danger' : 'text-success';
    const avgRating = getAverageRating(product.id);
    const reviewText = avgRating < 5.0 ? `(${avgRating.toFixed(1)})` : '(Baru)';
        
    return `
        <div class="col-6 col-md-4 col-lg-3">
            <a href="detail-produk.html?id=${product.id}" class="text-decoration-none text-body">
                <div class="card h-100 product-card shadow-sm">
                    <div class="product-image-placeholder ${product.imageClass}"></div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-semibold product-name">${product.name}</h5>
                        <p class="card-text text-warning fw-bold product-price">${formatRupiah(product.price)}</p>
                        
                        <div class="d-flex justify-content-between small mb-2">
                             <div class="${stockClass} fw-semibold">${stockStatus}</div>
                             <div class="text-muted"><i class="bi bi-fire me-1 text-danger"></i>${product.sold} Terjual</div>
                        </div>
                        
                        <div class="d-flex align-items-center mb-3 small">
                            <span class="text-warning me-1">${'★'.repeat(Math.round(avgRating))}</span>
                            <span class="text-muted">${reviewText}</span>
                        </div>

                        <button class="btn btn-sm btn-outline-warning mt-auto w-100">Lihat Detail</button>
                    </div>
                </div>
            </a>
        </div>
    `;
}

const CATEGORIES = ['Semua Produk', 'Baju', 'Atasan', 'Rok', 'Celana', 'Outer', 'Jilbab'];

// =================================================================
// FUNGSI UMUM (Shared Functions)
// =================================================================

// Helper: Format Rupiah
function formatRupiah(number) {
    return 'Rp' + (number).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Helper: Get Product by ID
function getProductById(id) {
    return PRODUCTS.find(p => p.id === id);
}

// Hitung rating rata-rata produk (berdasarkan review yang ada)
function getAverageRating(productId) {
    const reviews = productReviews[productId] || [];
    if (reviews.length === 0) return 0;
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    return totalRating / reviews.length;
}

// Update Keranjang Count di Navbar (Mengambil dari localStorage)
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cart-count').text(totalQty);
}

// ✅ FUNGSI DARK MODE - FIXED UNTUK SEMUA TOMBOL

function setupDarkModeToggle() {
    const body = $('body');
    
    // Tangani SEMUA tombol dark mode (desktop dan mobile)
    const allToggleButtons = $('#darkModeToggle, #darkModeToggleDesktop, #darkModeToggleMobile');
    
    console.log('Dark Mode Buttons Found:', allToggleButtons.length);
    console.log('Body Found:', body.length > 0);

    // Inisialisasi tema saat dimuat
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.attr('data-bs-theme', currentTheme);
    
    // Update semua icon sesuai tema awal
    allToggleButtons.each(function() {
        updateDarkModeIcons($(this), currentTheme);
    });

    // Event listener untuk SEMUA tombol toggle
    allToggleButtons.on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const isDark = body.attr('data-bs-theme') === 'dark';
        const newTheme = isDark ? 'light' : 'dark';
        
        console.log('🔄 Dark Mode Toggled!', 'Current:', isDark ? 'dark' : 'light', '→ New:', newTheme);
        
        // Update body attribute
        body.attr('data-bs-theme', newTheme);
        
        // Simpan ke localStorage
        localStorage.setItem('theme', newTheme);
        
        // Update SEMUA icon buttons
        allToggleButtons.each(function() {
            updateDarkModeIcons($(this), newTheme);
        });
        
        console.log('✅ Theme changed to:', newTheme);
    });
}

// Helper function untuk update icon
function updateDarkModeIcons(toggleButton, theme) {
    const lightIcon = toggleButton.find('.light-icon');
    const darkIcon = toggleButton.find('.dark-icon');
    
    if (theme === 'dark') {
        lightIcon.hide();
        darkIcon.show();
    } else {
        lightIcon.show();
        darkIcon.hide();
    }
}
// ----------------------------------------------------

// Toggle Auth Links (Login/Profile)
function updateAuthLinks() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    // 1. Ambil Email dari LocalStorage (ASUMSI ini disimpan saat login)
    const userEmail = localStorage.getItem('userEmail');
    let displayName = 'Pengguna'; // Default
    
    if (userEmail) {
        // Ambil bagian email sebelum '@'
        let namePart = userEmail.substring(0, userEmail.indexOf('@'));
        
        // Format: Huruf pertama kapital, sisanya kecil (Misal: Natasya)
        // Jika Anda ingin semua kapital (NATASYA), ganti baris ini:
        // displayName = namePart.toUpperCase(); 
        
        // Format nama depan (misal: Natasya)
        displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1).toLowerCase();
        
    } else if (localStorage.getItem('username')) {
        // Fallback ke 'username' jika ada, tapi tidak disarankan jika menggunakan email
        displayName = localStorage.getItem('username').split(' ')[0];
    }

    const authLinksContainer = $('#auth-links');
    authLinksContainer.empty();

    if (isLoggedIn) {
        authLinksContainer.append(`
            <div class="dropdown d-inline-block ms-3">
                <a class="btn btn-sm btn-outline-secondary dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="bi bi-person-fill"></i> ${displayName} 
                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a class="dropdown-item" href="profile.html"><i class="bi bi-gear me-2"></i> Pengaturan Akun</a></li>
                    <li><a class="dropdown-item" href="pesanan-saya.html"><i class="bi bi-box-seam me-2"></i> Pesanan Saya</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" id="logout-btn"><i class="bi bi-box-arrow-right me-2"></i> Logout</a></li>
                </ul>
            </div>
        `);

        $('#logout-btn').on('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            // Hapus juga kunci email yang baru
            localStorage.removeItem('userEmail'); 
            localStorage.removeItem('username');
            localStorage.removeItem('cartBeforeLogin');
            alert('Anda telah berhasil Logout.');
            window.location.reload();
        });

    } else {
        authLinksContainer.append(`
            <a href="login.html" class="btn btn-sm btn-outline-warning ms-3">
                <i class="bi bi-box-arrow-in-right me-1"></i> Login
            </a>
        `);
    }
}

// Hitung total harga keranjang dan simpan subtotal
function calculateTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Simpan subtotal ke localStorage untuk digunakan di halaman checkout/pembayaran
    localStorage.setItem('subtotal', subtotal);
    
    return subtotal;
}

// Render Cart (Digunakan di keranjang.html)
function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = $('#cart-items');
    const cartSummaryContainer = $('#cart-summary');
    cartItemsContainer.empty();

    if (cart.length === 0) {
        cartItemsContainer.html('<tr><td colspan="6" class="text-center py-5 text-muted">Keranjang Anda kosong. Yuk, temukan produk favoritmu!</td></tr>');
        cartSummaryContainer.html(`
            <div class="card p-3 shadow-sm">
                <h5 class="fw-bold">Ringkasan Belanja</h5>
                <hr>
                <div class="d-flex justify-content-between">
                    <span class="text-muted">Subtotal:</span>
                    <span class="fw-bold" id="subtotal-display">${formatRupiah(0)}</span>
                </div>
                <button id="checkout-btn" class="btn btn-warning mt-3 fw-bold" disabled>Lanjutkan ke Checkout</button>
            </div>
        `);
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            const row = `
                <tr data-variant-id="${item.variantId}">
                    <td class="align-middle" style="width: 250px;">
                        <div class="d-flex align-items-center">
                            <div class="product-image-placeholder ${item.imageClass} me-3 rounded" style="width: 60px; height: 60px;"></div>
                            <div>
                                <h6 class="mb-0 fw-semibold">${item.name}</h6>
                                <p class="small text-muted mb-0">${item.size} / ${item.color}</p>
                            </div>
                        </div>
                    </td>
                    <td class="align-middle fw-bold">${formatRupiah(item.price)}</td>
                    <td class="align-middle" style="width: 120px;">
                        <input type="number" class="form-control form-control-sm item-qty" value="${item.quantity}" min="1">
                    </td>
                    <td class="align-middle fw-bold text-warning">${formatRupiah(itemTotal)}</td>
                    <td class="align-middle text-center">
                        <button class="btn btn-sm btn-outline-danger remove-item" data-variant-id="${item.variantId}"><i class="bi bi-trash"></i></button>
                    </td>
                </tr>
            `;
            cartItemsContainer.append(row);
        });

        const subtotal = calculateTotal();

        cartSummaryContainer.html(`
            <div class="card p-3 shadow-sm">
                <h5 class="fw-bold">Ringkasan Belanja</h5>
                <hr>
                <div class="d-flex justify-content-between mb-3">
                    <span class="text-muted">Subtotal:</span>
                    <span class="fw-bold text-warning" id="subtotal-display">${formatRupiah(subtotal)}</span>
                </div>
                <button id="checkout-btn" class="btn btn-warning mt-2 fw-bold">Lanjutkan ke Checkout <i class="bi bi-arrow-right"></i></button>
                <a href="produk.html" class="btn btn-outline-secondary mt-2 btn-sm">Lanjut Belanja</a>
            </div>
        `);
    }
}

// Riwayat Pemesanan (DUMMY Data & Function)
function generateOrderId() {
    return 'KYNNA' + Math.random().toString(36).substring(2, 9).toUpperCase();
}

function saveOrderToHistory(orderData) {
    let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    orderHistory.unshift(orderData); // Tambahkan pesanan baru di awal
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
}

// Tracking Modal (Untuk pesanan-saya.html)
function renderTrackingModal(orderId) {
    const trackingData = {
        'KYNNA123ABC': [ // Dummy data untuk contoh pesanan
            { time: '10:00', status: 'Pesanan Dibuat' },
            { time: '12:30', status: 'Pembayaran Dikonfirmasi' },
            { time: '14:00', status: 'Diproses Penjual' },
            { time: '17:00', status: 'Diserahkan ke Kurir J&T' },
            { time: '09:00', status: 'Dalam Perjalanan ke Kota Tujuan', date: '06 Des' },
            { time: '15:00', status: 'Tiba di Sorting Center Lokal', date: '07 Des' },
        ],
        'KYNNAX4Y5Z': [
             { time: '09:00', status: 'Pesanan Dibuat' },
             { time: '11:00', status: 'Pembayaran Dikonfirmasi' },
             { time: '13:00', status: 'Sedang Diproses' },
        ],
    };
    
    let history = trackingData[orderId] || trackingData['KYNNA123ABC']; // Default jika ID tidak ditemukan
    
    let timelineHtml = `<div class="tracking-timeline">`;
    const today = new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'short'});

    history.reverse().forEach(step => {
        const date = step.date || today;
        const statusBadge = step.status === 'Pesanan Dibuat' ? 'bg-primary' : (step.status.includes('Dikonfirmasi') ? 'bg-success' : 'bg-secondary');
        
        timelineHtml += `
            <div class="d-flex mb-3">
                <span class="badge ${statusBadge} position-absolute translate-middle-x rounded-circle" style="left: -12px;">&nbsp;</span>
                <div>
                    <p class="mb-0 small text-muted">${date} - ${step.time} WIB</p>
                    <h6 class="fw-semibold">${step.status}</h6>
                </div>
            </div>
        `;
    });

    timelineHtml += `</div>`;
    
    const modalHtml = `
        <div class="modal fade" id="trackingModal" tabindex="-1" aria-labelledby="trackingModalLabel" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title" id="trackingModalLabel">Lacak Pesanan #${orderId}</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                ${timelineHtml}
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
              </div>
            </div>
          </div>
        </div>
    `;

    // Hapus modal lama dan tambahkan yang baru, lalu tampilkan
    $('#trackingModal').remove();
    $('body').append(modalHtml);
    new bootstrap.Modal(document.getElementById('trackingModal')).show();
}


// =================================================================
// INITIALIZATION
// =================================================================

$(document).ready(function() {
    updateCartCount();
    setupDarkModeToggle(); // Panggil fungsi Dark Mode saat dokumen siap
    updateAuthLinks(); // Panggil saat dimuat untuk menampilkan link Login/Profile
});

// =================================================================
// SIMULASI FITUR FOLLOW & CHAT (Untuk Frontend)
// =================================================================

// Data Dummy Chat (hanya untuk tampilan/simulasi)
const DUMMY_CHAT_DATA = {
    'Admin KYNNA': [
        { sender: 'Admin KYNNA', message: 'Halo! Ada yang bisa kami bantu terkait pesanan Anda?', timestamp: '2024-12-09 10:00' },
        { sender: 'Pengguna KYNNA', message: 'Saya ingin bertanya tentang ketersediaan Oversize T-Shirt White ukuran XL.', timestamp: '2024-12-09 10:05' },
        { sender: 'Admin KYNNA', message: 'Tentu, produk tersebut masih tersedia dalam stok. Apakah Anda ingin menambahkannya ke keranjang?', timestamp: '2024-12-09 10:07' }
    ],
    'Pengguna Lain 1': [
        { sender: 'Pengguna Lain 1', message: 'Rok plisket yang Anda beli bagus sekali, cocok dengan atasan saya!', timestamp: '2024-12-09 11:30' }
    ]
};

// Data Dummy Follow (Follower dan Following)
// Asumsikan 'Pengguna KYNNA' (user yang sedang login) adalah subjek
const DUMMY_FOLLOW_DATA = {
    followers: ['Admin KYNNA', 'Pengguna Lain 1', 'Fashionista'],
    following: ['Admin KYNNA', 'Influencer Gaya', 'KYNNA Official']
};

/**
 * Mendapatkan data chat untuk kontak tertentu (simulasi)
 * @param {string} contactName - Nama kontak.
 */
function getChatHistory(contactName) {
    return DUMMY_CHAT_DATA[contactName] || [];
}

/**
 * Mendapatkan status follow untuk user yang sedang login
 * @param {string} profileName - Nama profil yang dilihat.
 */
function getFollowStatus(profileName) {
    const username = localStorage.getItem('username') || 'Default User';
    
    // Asumsi: Kita hanya menampilkan tombol follow/chat jika melihat profil ORANG LAIN
    if (profileName === username) {
        return { isSelf: true, isFollowing: false }; // Tidak bisa follow diri sendiri
    }
    
    // Simulasi: Cek apakah user sedang mengikuti profil ini
    const isFollowing = DUMMY_FOLLOW_DATA.following.includes(profileName);
    
    return { isSelf: false, isFollowing: isFollowing };
}

/**
 * Mengubah status follow (simulasi)
 * @param {string} profileName - Nama profil yang di-follow/unfollow.
 */
window.toggleFollow = function(profileName) {
    let following = DUMMY_FOLLOW_DATA.following;
    const index = following.indexOf(profileName);
    
    if (index > -1) {
        following.splice(index, 1); // Unfollow
        alert(`Anda berhenti mengikuti ${profileName}. (Simulasi)`);
    } else {
        following.push(profileName); // Follow
        alert(`Anda sekarang mengikuti ${profileName}! (Simulasi)`);
    }
    
    // Perbarui tampilan (Jika di halaman profil orang lain, ini akan merender ulang tombol)
    // Di sini kita hanya mengalihkan untuk menghindari kerumitan render ulang DOM di script.js
    window.location.reload(); 
}

/**
 * Memuat dan menampilkan riwayat chat ke modal
 * @param {string} contactName - Nama kontak yang di-chat.
 */
window.loadChatModal = function(contactName) {
    const chatHistory = getChatHistory(contactName);
    const modalBody = $('#chat-modal-body');
    const modalTitle = $('#chat-modal-title');

    modalTitle.html(`<i class="bi bi-chat-dots-fill me-2"></i> ${contactName}`);
    modalBody.empty();

    if (chatHistory.length === 0) {
        modalBody.html('<p class="text-center text-muted mt-5">Belum ada riwayat chat dengan pengguna ini. Mulai percakapan sekarang!</p>');
    } else {
        chatHistory.forEach(chat => {
            const isUser = chat.sender === localStorage.getItem('username');
            
            const chatBubble = `
                <div class="d-flex ${isUser ? 'justify-content-end' : 'justify-content-start'} mb-3">
                    <div class="chat-bubble p-2 rounded-3 ${isUser ? 'bg-primary text-white' : 'bg-light border'}">
                        <p class="mb-0 small">${chat.message}</p>
                        <p class="text-end mb-0" style="font-size: 0.65rem; opacity: 0.7;">${new Date(chat.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute:'2-digit' })}</p>
                    </div>
                </div>
            `;
            modalBody.append(chatBubble);
        });
    }

    // Tampilkan modal
    const chatModal = new bootstrap.Modal(document.getElementById('chatModal'));
    chatModal.show();
    
    // Scroll ke bawah
    modalBody.scrollTop(modalBody[0].scrollHeight);
}

// Simulasi kirim chat
window.sendChat = function(event, contactName) {
    event.preventDefault();
    const chatInput = $('#chat-input-message');
    const message = chatInput.val().trim();
    
    if (message) {
        alert(`[SIMULASI] Mengirim pesan ke ${contactName}: "${message}"`);
        chatInput.val(''); // Kosongkan input
        
        // Simulasi tambah ke riwayat chat (hanya di tampilan)
        const modalBody = $('#chat-modal-body');
        const newMessageHtml = `
            <div class="d-flex justify-content-end mb-3">
                <div class="chat-bubble p-2 rounded-3 bg-primary text-white">
                    <p class="mb-0 small">${message}</p>
                    <p class="text-end mb-0" style="font-size: 0.65rem; opacity: 0.7;">${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute:'2-digit' })}</p>
                </div>
            </div>
        `;
        modalBody.append(newMessageHtml);
        modalBody.scrollTop(modalBody[0].scrollHeight);
    }
}

// Tambahkan data follow ke profil.html
const originalProfileRender = window.onload;
window.onload = function() {
    if (typeof originalProfileRender === 'function') {
        originalProfileRender();
    }
    
    if ($('#profile-info-container').length) {
        const followingCount = DUMMY_FOLLOW_DATA.following.length;
        const followersCount = DUMMY_FOLLOW_DATA.followers.length;
        
        $('#following-count').text(followingCount);
        $('#followers-count').text(followersCount);
    }
};

// Data Dummy untuk Ulasan (DIPINDAHKAN KE SINI DARI detail-produk.html untuk efisiensi)
const productReviews = {
    'p7': [
        {
            name: "Ayu L.",
            rating: 5,
            comment: "Dressnya sangat elegan dan bahannya jatuh! Suka sekali dengan warna Taupe-nya. Pengiriman cepat.",
            date: "2025-12-09",
            imageClass: ""
        },
        {
            name: "Budi S.",
            rating: 4,
            comment: "Kualitas oke, tapi bagian lengan sedikit sempit. Overall bagus. Warna sesuai foto.",
            date: "2025-12-05",
            imageClass: "review-image-placeholder-2"
        },
        {
            name: "Citra M.",
            rating: 5,
            comment: "Sangat puas! Dress ini jadi outfit andalan saya untuk acara formal.",
            date: "2025-11-28",
            imageClass: ""
        }
    ],
    'p4': [
        {
            name: "Dini A.",
            rating: 5,
            comment: "Celana denimnya nyaman dipakai seharian, potongan wide leg lagi hits banget!",
            date: "2025-11-01",
            imageClass: ""
        }
    ],
    'p3': [
        {
            name: "Fira K.",
            rating: 4.5,
            comment: "Bahannya adem dan mudah dibentuk. Sedikit tipis, tapi oke lah buat harian. Bintang 4.5!",
            date: "2025-10-20",
            imageClass: ""
        }
    ],
    'p5': [
        {
            name: "Gilang P.",
            rating: 3.5,
            comment: "Rajutannya bagus, tebal. Sayangnya agak kepanjangan di saya yang pendek. Pengiriman standar.",
            date: "2025-12-02",
            imageClass: ""
        }
    ]
};