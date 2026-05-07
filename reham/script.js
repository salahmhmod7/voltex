// دالة الإضافة للسلة
function addtocart(name, price) {
    // 1. نجيب السلة القديمة من الذاكرة أو ننشئ واحدة جديدة لو فاضية
    let cart = JSON.parse(localStorage.getItem('vortex_cart')) || [];
    
    // 2. نضيف المنتج الجديد للشنطة
    cart.push({ name: name, price: price });
    
    // 3. نحفظ الشنطة الجديدة في ذاكرة المتصفح
    localStorage.setItem('vortex_cart', JSON.stringify(cart));
    
    // 4. تحديث السعر في الصفحة الحالية (اختياري)
    updateTotal();
    
    alert(name + " اتضاف للسلة بنجاح!");
}

function updateTotal() {
    let cart = JSON.parse(localStorage.getItem('vortex_cart')) || [];
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let totalElement = document.getElementById('total');
    if (totalElement) {
        totalElement.innerHTML = total;
    }
}

// تشغيل التحديث فور تحميل الصفحة عشان الرقم ميرجعش صفر لو عملتي Refresh
updateTotal();