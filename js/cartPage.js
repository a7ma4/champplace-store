function updateCartPage(){

let body = document.getElementById("cartPage");
let cartPageTotal = document.getElementById("cartPage-total-price");
let countPage = document.getElementById("cartPage-total-count");

let cart = JSON.parse(localStorage.getItem('myCart')) || [];

body.innerHTML = '';

let total = 0;

if (cart.length === 0) {
    body.innerHTML = '<p class="text-center text-muted mt-5">السلة فاضية يا نجم</p>';
    cartPageTotal.innerText = "0.00 $";
    countPage.innerText = "0";
    return;
}

cart.forEach((item , index)=>{

    total += parseFloat(item.price) * item.quantity;

    body.innerHTML += `
    <div class="d-flex align-items-center mb-3 border-bottom pb-2">
        <img src="${item.img}" style="width: 50px;" class="me-3 rounded">
        <div class="flex-grow-1 d-flex gap-5 align-items-center ">
        <div> 
            <h6 class="mb-0 small text-white">${item.name}</h6>
            <span class="text-secondary small">${(item.price * item.quantity).toFixed(2)} $</span>
        </div>
            <div class="d-flex align-items-center mt-1">
                <button class="btn btn-sm btn-outline-light py-0 px-2" onclick="changeQuantity(${index}, -1)">-</button>
                <span class="mx-2 text-white small">${item.quantity}</span>
                <button class="btn btn-sm btn-outline-light py-0 px-2" onclick="changeQuantity(${index}, 1)">+</button>
            </div>
        </div>

        <button class="btn btn-sm text-danger" onclick="remove(${index})">
            <i class="fa-solid fa-trash"></i>
        </button>
    </div>
    `
})

cartPageTotal.innerText = total.toFixed(2) + " $";
countPage.innerText = cart.length;

updateCart(); // 👈 تحديث السلة الصغيرة
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    
    // بنستخدم reduce عشان نجمع كل الـ quantity اللي جوه المصفوفة
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // بنعرض الرقم في العنصر اللي واخد ID "cart-count"
    const countElement = document.getElementById('cart-total-count');
    const count = document.getElementById('cart-count');
    const countElementPage = document.getElementById('cartPage-total-count');

    if (countElement && countElementPage) {
        countElement.innerText = totalCount;
        count.innerText = totalCount;
        countElementPage.innerText = totalCount;

    }
}

window.onload = () => {
    updateCartPage();

};