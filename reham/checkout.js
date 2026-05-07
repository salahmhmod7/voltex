function displayOrderSummary() {
    // التأكد من سحب البيانات بالاسم الصح
    const cart = JSON.parse(localStorage.getItem('vortex_cart')) || [];
    const itemsContainer = document.getElementById('checkout-items-list');
    const totalElement = document.getElementById('checkout-total');
    let total = 0;

    if (cart.length === 0) {
        itemsContainer.innerHTML = "<p style='color:gray;'>Your cart is empty.</p>";
        return;
    }

    // بناء قائمة المنتجات
    itemsContainer.innerHTML = cart.map(item => {
        total += Number(item.price);
        return `
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-family: sans-serif;">
                <span>${item.name}</span>
                <span style="font-weight: bold;">$${item.price}</span>
            </div>
        `;
    }).join('');

    // تحديث المجموع
    totalElement.innerText = total;
}

// تشغيل الدالة فور تحميل الصفحة
displayOrderSummary();

// كود زرار Confirm Payment
document.getElementById("payment-form").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Payment Successful! Your order from VORTEX is on the way ❤️");
    localStorage.removeItem('vortex_cart'); // تفريغ السلة بعد الشراء
    window.location.href = "index.html"; // الرجوع للرئيسية
});