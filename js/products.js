// 1. قاعدة بيانات المنتجات
const products = [
    {
        id: 1,
        name: "Ball",
        price: 20.00,
        img: "./images/ball1.avif" ,
        bestSell : "BEST SELLER" ,
        category : "balls"
    },
    {
        id: 2,
        name: "T-SHIRT",
        price: 25.00,
        img: "./images/t-shirt1.avif" ,
        bestSell : "BEST SELLER",
        category : "shirts"
    },
    {
        id: 3,
        name: "T-SHIRT",
        price: 50.00,
        img: "./images/t-shirt2.avif",
        category : "shirts",
        sale : 10
    },
    {
        id: 4,
        name: "GOLDEN BALL",
        price: 30.00,
        img: "./images/goolden-ball.avif" ,
        bestSell : "BEST SELLER" ,
        category : "balls"
    },
    {
        id: 5,
        name: "CAP",
        price: 15.00,
        img: "./images/cap.avif",
        category : "caps",
        sale : 5
    },
    {
        id: 6,
        name: "BLUE CAP",
        price: 25.00,
        img: "./images/blueCap.avif" ,
        bestSell : "BEST SELLER",
        category : "caps"
    },
    {
        id: 7,
        name: "T-SHIRT",
        price: 80.00,
        img: "./images/t-shirt3.avif",
        category : "shirts"
    },
    {
        id: 8,
        name: "T-SHIRT",
        price: 90.00,
        img: "./images/t-shirt4.avif",
        category : "shirts",
        sale : 10
    },
    {
        id: 9,
        name: "T-SHIRT",
        price: 100.00,
        img: "./images/t-shirt5.avif",
        category : "shirts"
    },
    {
        id: 10,
        name: "BALL",
        price: 20.00,
        img: "./images/ball4.avif",
        category : "balls"
    },
    {
        id: 11,
        name: "BALL",
        price: 25.00,
        img: "./images/ball3.avif",
        category : "balls",
        sale : 7
    },
    {
        id: 12,
        name: "BALL",
        price: 15.00,
        img: "./images/ball2.avif",
        category : "balls"
    },
    {
        id: 13,
        name: "CAP",
        price: 50.00,
        img: "./images/cap8.avif",
        category : "caps",
        sale : 15
    },
    {
        id: 14,
        name: "BALL",
        price: 55.00,
        img: "./images/ballBlack.avif",
        category : "balls" ,
        bestSell : "BEST SELLER"
    },
    {
        id: 15,
        name: "CAP",
        price: 40.00,
        img: "./images/greenCap.avif",
        category : "caps"
    },
    {
        id: 16,
        name: "CAP",
        price: 45.00,
        img: "./images/starCap.avif",
        category : "caps"
    },
    {
        id: 17,
        name: "CAP",
        price: 50.00,
        img: "./images/redCap.avif",
        category : "caps",
        sale : 20
    },
    {
        id: 18,
        name: "T-SHIRT",
        price: 110.00,
        img: "./images/t-shirt6.avif",
        category : "shirts" ,
        bestSell : "BEST SELLER"
    }

];

function renderProducts(){

    const row = document.getElementById("products-row");
    const bestSeller = document.getElementById("bestSeller")
    const jerseys = document.getElementById("jerseys-row")
    const hats = document.getElementById("hats-row")
    const balls = document.getElementById("balls-row")
    const sale = document.getElementById("sale-row")






if(row){
    row.innerHTML = "" 



        products.forEach((x)=>{

        row.innerHTML += `
        
        <div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
  <div class="renderCard position-relative w-100 d-flex flex-column align-items-center gap-2">
    
    <div class="w-100 position-relative">

      ${x.bestSell ? `
        <div class="badge bg-danger position-absolute top-0 start-0 m-2">
          Best Seller
        </div>` : ""}

      ${x.sale ? `
        <div class="badge bg-danger position-absolute top-0 end-0 m-2">
          Sale
        </div>` : ""}

      <img src="${x.img}" class="img-fluid w-100" style="height: 300px; object-fit: cover;" />

    </div>

    <div class="text-center">
      <p class="fs-5 fw-bold">${x.name}</p>

      <div class="d-flex gap-2 justify-content-center align-items-center">
        <span class="text-success fw-bold">$${x.price}</span>

        ${x.sale ? `
          <span class="text-danger small text-decoration-line-through">
            $${x.sale}
          </span>` : ""}
      </div>
    </div>

                           <div class="p-2 w-100">
            <button class="btn btn-primary w-100 addCart " id="" 
            data-pro-id="${x.id}" 
            data-pro-name="${x.name}"
            data-pro-price="${x.price}"
            data-pro-img="${x.img}"
            >Add Yo Cart</button>
            </div>
            </div>
        
        `





    })
}


if(bestSeller){
    bestSeller.innerHTML =""

    
        products.forEach((x)=>{


        x.bestSell ?
bestSeller.innerHTML += `
<div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
  <div class="renderCard position-relative w-100 d-flex flex-column align-items-center gap-2">
    
    <div class="w-100 position-relative">

      ${x.bestSell ? `
        <div class="badge bg-danger position-absolute top-0 start-0 m-2">
          Best Seller
        </div>` : ""}

      ${x.sale ? `
        <div class="badge bg-danger position-absolute top-0 end-0 m-2">
          Sale
        </div>` : ""}

      <img src="${x.img}" class="img-fluid w-100" style="height: 300px; object-fit: cover;" />

    </div>

    <div class="text-center">
      <p class="fs-5 fw-bold">${x.name}</p>

      <div class="d-flex gap-2 justify-content-center align-items-center">
        <span class="text-success fw-bold">$${x.price}</span>

        ${x.sale ? `
          <span class="text-danger small text-decoration-line-through">
            $${x.sale}
          </span>` : ""}
      </div>
    </div>

    <button class="btn btn-primary addCart w-75"
      data-pro-id="${x.id}"
      data-pro-name="${x.name}"
      data-pro-price="${x.price}"
      data-pro-img="${x.img}">
      Add To Cart
    </button>

  </div>
</div>
`
        : "";

       

    })

}


if(jerseys){

jerseys.innerHTML = "" 

const filteredJerseys = products.filter(x => x.category === "shirts");

    filteredJerseys.forEach((x)=>{



        jerseys.innerHTML += `
        
<div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
  <div class="renderCard position-relative w-100 d-flex flex-column align-items-center gap-2">
    
    <div class="w-100 position-relative">

      ${x.bestSell ? `
        <div class="badge bg-danger position-absolute top-0 start-0 m-2">
          Best Seller
        </div>` : ""}

      ${x.sale ? `
        <div class="badge bg-danger position-absolute top-0 end-0 m-2">
          Sale
        </div>` : ""}

      <img src="${x.img}" class="img-fluid w-100" style="height: 300px; object-fit: cover;" />

    </div>

    <div class="text-center">
      <p class="fs-5 fw-bold">${x.name}</p>

      <div class="d-flex gap-2 justify-content-center align-items-center">
        <span class="text-success fw-bold">$${x.price}</span>

        ${x.sale ? `
          <span class="text-danger small text-decoration-line-through">
            $${x.sale}
          </span>` : ""}
      </div>
    </div>

    <button class="btn btn-primary addCart w-75"
      data-pro-id="${x.id}"
      data-pro-name="${x.name}"
      data-pro-price="${x.price}"
      data-pro-img="${x.img}">
      Add To Cart
    </button>

  </div>
</div>       
        `





    })

}


if(hats){

hats.innerHTML = "" 

const hatsCat = products.filter(x => x.category === "caps");

    hatsCat.forEach((x)=>{



        hats.innerHTML += `
        
         
<div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
  <div class="renderCard position-relative w-100 d-flex flex-column align-items-center gap-2">
    
    <div class="w-100 position-relative">

      ${x.bestSell ? `
        <div class="badge bg-danger position-absolute top-0 start-0 m-2">
          Best Seller
        </div>` : ""}

      ${x.sale ? `
        <div class="badge bg-danger position-absolute top-0 end-0 m-2">
          Sale
        </div>` : ""}

      <img src="${x.img}" class="img-fluid w-100" style="height: 300px; object-fit: cover;" />

    </div>

    <div class="text-center">
      <p class="fs-5 fw-bold">${x.name}</p>

      <div class="d-flex gap-2 justify-content-center align-items-center">
        <span class="text-success fw-bold">$${x.price}</span>

        ${x.sale ? `
          <span class="text-danger small text-decoration-line-through">
            $${x.sale}
          </span>` : ""}
      </div>
    </div>

    <button class="btn btn-primary addCart w-75"
      data-pro-id="${x.id}"
      data-pro-name="${x.name}"
      data-pro-price="${x.price}"
      data-pro-img="${x.img}">
      Add To Cart
    </button>

  </div>
</div>       
        
        `





    })

}
    
if(balls){

balls.innerHTML = "" 

const ballsCat = products.filter(x => x.category === "balls");

    ballsCat.forEach((x)=>{



        balls.innerHTML += `
             
<div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
  <div class="renderCard position-relative w-100 d-flex flex-column align-items-center gap-2">
    
    <div class="w-100 position-relative">

      ${x.bestSell ? `
        <div class="badge bg-danger position-absolute top-0 start-0 m-2">
          Best Seller
        </div>` : ""}

      ${x.sale ? `
        <div class="badge bg-danger position-absolute top-0 end-0 m-2">
          Sale
        </div>` : ""}

      <img src="${x.img}" class="img-fluid w-100" style="height: 300px; object-fit: cover;" />

    </div>

    <div class="text-center">
      <p class="fs-5 fw-bold">${x.name}</p>

      <div class="d-flex gap-2 justify-content-center align-items-center">
        <span class="text-success fw-bold">$${x.price}</span>

        ${x.sale ? `
          <span class="text-danger small text-decoration-line-through">
            $${x.sale}
          </span>` : ""}
      </div>
    </div>

    <button class="btn btn-primary addCart w-75"
      data-pro-id="${x.id}"
      data-pro-name="${x.name}"
      data-pro-price="${x.price}"
      data-pro-img="${x.img}">
      Add To Cart
    </button>

  </div>
</div>       
        
        `





    })

}

if(sale){

sale.innerHTML = "" 
const sales = products.filter(x => x.sale);

    sales.forEach((x)=>{



        sale.innerHTML += `
              
<div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
  <div class="renderCard position-relative w-100 d-flex flex-column align-items-center gap-2">
    
    <div class="w-100 position-relative">

      ${x.bestSell ? `
        <div class="badge bg-danger position-absolute top-0 start-0 m-2">
          Best Seller
        </div>` : ""}

      ${x.sale ? `
        <div class="badge bg-danger position-absolute top-0 end-0 m-2">
          Sale
        </div>` : ""}

      <img src="${x.img}" class="img-fluid w-100" style="height: 300px; object-fit: cover;" />

    </div>

    <div class="text-center">
      <p class="fs-5 fw-bold">${x.name}</p>

      <div class="d-flex gap-2 justify-content-center align-items-center">
        <span class="text-success fw-bold">$${x.price}</span>

        ${x.sale ? `
          <span class="text-danger small text-decoration-line-through">
            $${x.sale}
          </span>` : ""}
      </div>
    </div>

    <button class="btn btn-primary addCart w-75"
      data-pro-id="${x.id}"
      data-pro-name="${x.name}"
      data-pro-price="${x.price}"
      data-pro-img="${x.img}">
      Add To Cart
    </button>

  </div>
</div>       
        
        `





    })

}

event()
}

renderProducts();