const buyButton = document.querySelector('.add-to-cart-btn');
const qtyInput = document.getElementById('quantity');

buyButton.onclick = function() {
    const productName = document.querySelector('.product-title').innerText;
    const priceText = document.querySelector('.product-price').innerText;
    const qty = parseInt(qtyInput.value);

    if (qty > 0) {
        // استخراج الرقم فقط من نص السعر (مثلاً 59 بدلاً من $59.00)
        const itemPrice = parseFloat(priceText.replace('$', ''));

        // تجهيز بيانات المنتج بنفس الصيغة التي تتوقعها صفحة السلة
        const productData = {
            name: productName,
            price: itemPrice, // السعر اللي هيتجمع في صفحة السلة
            quantity: qty
        };

        // 1. جلب البيانات القديمة باستخدام المفتاح الموحد vortex_cart
        let cart = JSON.parse(window.localStorage.getItem('vortex_cart')) || [];
        
        // 2. إضافة المنتج الجديد (يمكنك تعديل الكود ليضيف المنتج بعدد المرات المطلوبة)
        for(let i=0; i < qty; i++) {
            cart.push(productData);
        }
        
        // 3. حفظ السلة المحدثة بنفس المفتاح الموحد
        window.localStorage.setItem('vortex_cart', JSON.stringify(cart));

        window.alert(qty + " " + productName + "(s) added to cart.");
    } else {
        window.alert("Invalid quantity!");
    }
};

const reviewForm = document.querySelector('.user-submission form');
const commentsList = document.querySelector('.comments-list');

reviewForm.onsubmit = function(e) {
    e.preventDefault();
    const rating = Number(document.getElementById('user-rating').value);
    const text = document.getElementById('user-comment').value;

    let feedback;
    switch(rating) {
        case 5: feedback = "Excellent!"; break;
        case 4: feedback = "Good."; break;
        default: feedback = "Thanks for feedback.";
    }

    let stars = "";
    for (let i = 1; i <= 5; i++) {
        stars += (i <= rating) ? "★" : "☆";
    }

    const reviewCard = document.createElement('article');
    reviewCard.className = 'comment';
    reviewCard.innerHTML = "<strong>" + feedback + "</strong><p>" + text + "</p><span>" + stars + "</span>";
    
    commentsList.prepend(reviewCard);
    reviewForm.reset();
};

// استهداف زرار القلب في صفحة المنتج
const wishlistBtn = document.querySelector('.wishlist-btn');

if (wishlistBtn) {
    wishlistBtn.addEventListener('click', function() {
        const product = {
            id: this.getAttribute('data-id'),
            name: this.getAttribute('data-name'),
            price: this.getAttribute('data-price'),
            image: this.getAttribute('data-image')
        };

        let wishlist = JSON.parse(localStorage.getItem('vortexWishlist')) || [];
        const isExist = wishlist.find(item => item.id === product.id);

        if (!isExist) {
            wishlist.push(product);
            localStorage.setItem('vortexWishlist', JSON.stringify(wishlist));
            
            this.innerHTML = '♥'; 
            this.style.color = '#ff4d4d'; // يغير اللون للأحمر عشان اليوزر يعرف إنه ضاف
            
            alert('Added to Wishlist! ❤️');
            
            // تم حذف سطر window.location.href من هنا عشان يفضل في مكانه
        } else {
            alert('This item is already in your wishlist!');
            // تم حذف التوجيه التلقائي من هنا أيضاً
        }
    });
}

updateWishlistUI();

console.log("Current Browser Width: " + window.innerWidth);
console.log("Storage Type: " + typeof window.localStorage);
