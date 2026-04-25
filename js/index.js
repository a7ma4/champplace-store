function event(){

const allButtons = document.querySelectorAll(".addCart");
allButtons.forEach((btn) => {
    btn.onclick = (e) => {
        const proData = e.currentTarget.dataset;

        const product = {
            id: proData.proId,
            name: proData.proName,
            price: parseFloat(proData.proPrice),
            img: proData.proImg
        };

        // نادي دالة الإضافة بتاعتك
        addToCart(product);
    };
});
}



function addToCart(product){

    let cart = JSON.parse(localStorage.getItem('myCart')) || [];

// البحث عن المنتج في السلة بواسطة الـ ID
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        // لو موجود، زود الكمية بس
        existingProduct.quantity += 1;
    } else {
        // لو مش موجود، ضيفه وحط له خاصية الكمية بـ 1
        product.quantity = 1;
        cart.push(product);
    }
    localStorage.setItem('myCart' , JSON.stringify(cart));

    updateCart();
    updateCartPage();
    updateCartCount()
}




function updateCart(){

    let body = document.getElementById("cart-items-container") ;
    let cartTotal = document.getElementById("cart-total-price") ;
    let count = document.getElementById("cart-total-count") ;
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];

    body.innerHTML= '';
  

    let total = 0; // مخزن المجموع

if (cart.length === 0) {
        body.innerHTML = '<p class="text-center text-muted mt-5">السلة فاضية يا نجم</p>';
        cartTotal.innerText = "0.00 $";
        return;
}


cart.forEach((item , index)=>{
        // total += item.price;
        total += parseFloat(item.price) * item.quantity;
        body.innerHTML += `
        
        <div class="d-flex align-items-center mb-3 border-bottom pb-2">
                <img src="${item.img}" style="width: 50px;" class="me-3 rounded">
                <div class="flex-grow-1">
                    <h6 class="mb-0 small text-white">${item.name}</h6>
                    <span class="text-secondary small"> ${(item.price * item.quantity).toFixed(2)} $</span>
                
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

    cartTotal.innerText = total + "$"
    updateCartCount()


}





function changeQuantity(index, delta) {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];

    // تحديث الكمية (delta هيكون إما 1 أو -1)
    cart[index].quantity += delta;

    // لو الكمية وصلت لصفر، نمسح العنصر تماماً
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCart(); // إعادة الرسم عشان نشوف التغيير
    updateCartCount()
    updateCartPage()

}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    
    // بنستخدم reduce عشان نجمع كل الـ quantity اللي جوه المصفوفة
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // بنعرض الرقم في العنصر اللي واخد ID "cart-count"
    const countElement = document.getElementById('cart-total-count');
    const count = document.getElementById('cart-count');


    if (countElement  && count) {
        countElement.innerText = totalCount;
        count.innerText = totalCount;


    }
}



function remove({index}){
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];

    cart.splice(index , 1);
    localStorage.setItem("myCart" , JSON.stringify(cart))

    // 4. إعادة عرض السلة عشان اليوزر يشوف التغيير فوراً
    updateCart();
    updateCartCount()
    updateCartPage()
    

}

// أول ما المتصفح يخلص تحميل، اعرض اللي في السلة فوراً
window.onload = () => {
    updateCart();
    // updateCartPage();
    updateCartCount()
renderProducts();
};

const shopToggle = document.querySelector(".shop-toggle");
const dropdownBox = document.querySelector(".dropdown-box");

shopToggle.onclick = () => {
  dropdownBox.classList.toggle("show");
  shopToggle.classList.toggle("active");
};