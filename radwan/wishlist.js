function addToWishlist(name, price, image) {
    // 1. نجيب القائمة الحالية من المتصفح أو ننشئ مصفوفة فاضية
    let wishlist = JSON.parse(localStorage.getItem('vortexWishlist')) || [];

    // 2. نجهز بيانات المنتج (الـ ID هنا هو الاسم عشان مفيش داتابيز)
    const product = { name, price, image };

    // 3. نتأكد إن المنتج مش موجود قبل كده عشان ميتكررش
    const exists = wishlist.find(item => item.name === name);
    
    if (!exists) {
        wishlist.push(product);
        localStorage.setItem('vortexWishlist', JSON.stringify(wishlist));
        alert('Product added to Wishlist! ❤️');
    } else {
        alert('Product is already in your Wishlist!');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('wishlist-grid');
    const wishlist = JSON.parse(localStorage.getItem('vortexWishlist')) || [];

    // لو القائمة فيها منتجات، امسح رسالة "الفارغة" وابدأ ارسم
    if (wishlist.length > 0) {
        grid.innerHTML = ''; // مسح المحتوى القديم

        wishlist.forEach((item, index) => {
            // بناء الكارت بنفس استايل الـ Shop بتاعك بالظبط
            const card = `
                <article class="card">
                    <div class="img-wrap">
                        <img src="${item.image}" class="prod-img">
                    </div>
                    <div class="meta">
                        <div class="pname">${item.name}</div>
                        <div class="price">$${item.price}</div>
                    </div>
                    <div class="button-group">
                        <button class="btn remove-item" onclick="removeFromWishlist(${index})" style="background: #ff4d4d; color: white;">REMOVE</button>
                        <button class="btn add" onclick="addtocart('${item.name}', ${item.price})">ADD TO CART</button>
                    </div>
                </article>
            `;
            grid.innerHTML += card;
        });
    }
});

// فانكشن الحذف
function removeFromWishlist(index) {
    let wishlist = JSON.parse(localStorage.getItem('vortexWishlist'));
    wishlist.splice(index, 1); // حذف العنصر من المصفوفة
    localStorage.setItem('vortexWishlist', JSON.stringify(wishlist));
    location.reload(); // إعادة تحميل الصفحة لتحديث الشكل
}
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('wishlist-grid');
    const wishlist = JSON.parse(localStorage.getItem('vortexWishlist')) || [];

    if (wishlist.length > 0) {
        grid.innerHTML = ''; 

        wishlist.forEach((item, index) => {
            grid.innerHTML += `
                <article class="card">
                    <div class="img-wrap">
                        <img src="${item.image}" class="prod-img">
                    </div>
                    <div class="meta">
                        <div class="pname">${item.name}</div>
                        <div class="price">$${item.price}</div>
                    </div>
                    <div class="button-group">
                        <button class="btn" style="background:#ff4d4d; color:white;" onclick="removeItem(${index})">REMOVE</button>
                        
                        <button class="btn add" onclick="addToCartFromWishlist('${item.name}', ${item.price})">ADD TO CART</button>
                    </div>
                </article>
            `;
        });
    }
});

// الفانكشن اللي بتنقل المنتج من الـ Wishlist للسلة
function addToCartFromWishlist(name, price) {
    // 1. جلب السلة الحالية باستخدام المفتاح الموحد vortex_cart
    let cart = JSON.parse(localStorage.getItem('vortex_cart')) || [];
    
    // 2. إضافة المنتج الجديد للسلة
    cart.push({
        name: name,
        price: price
    });
    
    // 3. حفظ السلة المحدثة
    localStorage.setItem('vortex_cart', JSON.stringify(cart));
    
    alert(name + " has been added to your cart! 🛒");
}

function removeItem(index) {
    let wishlist = JSON.parse(localStorage.getItem('vortexWishlist'));
    wishlist.splice(index, 1);
    localStorage.setItem('vortexWishlist', JSON.stringify(wishlist));
    location.reload();
}