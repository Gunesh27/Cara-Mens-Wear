//get essential elements

let menuBtn = document.querySelector(".menu-btn");
let closeBtn = document.querySelector(".menu-close");
let menu = document.querySelector(".nav");
let mobile = window.matchMedia("(max-width: 650px)");
//hamburger menu
menuBtn.addEventListener("click", () => {
  menu.style.display = "inline-flex";
  menuBtn.style.display = "none";
  closeBtn.style.display = "block";
});
closeBtn.addEventListener("click", () => {
  menu.style.display = "none";
  menuBtn.style.display = "block";
  closeBtn.style.display = "none";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    if (mobile.matches) {
      menu.style.display = "none";
      menuBtn.style.display = "block";
      closeBtn.style.display = "none";
    }
  });
});

mobile.addEventListener("change", (e) => {
  if (!e.matches) {
    menu.removeAttribute("style");
    menuBtn.removeAttribute("style");
    closeBtn.removeAttribute("style");
  }
});

// increment or decrement the product's quantity
document.querySelectorAll(".card").forEach((card) => {
  let addToCartBtn = card.querySelector("#addToCartBtn");
  let addBtn = card.querySelector(".add");
  let removeBtn = card.querySelector(".remove");
  let cartValueSection = card.querySelector(".cartValue");
  let count = 0;
  let quantity = card.querySelector(".quantity");

  addBtn.addEventListener("click", () => {
    count += 1;

    render();
  });

  removeBtn.addEventListener("click", () => {
    count -= 1;
    render();
  });

  addToCartBtn.addEventListener("click", () => {
    quantity.textContent = 1;
    count = 1;
    addToCartBtn.style.display = "none";
    cartValueSection.style.display = "flex";
  });

  function render() {
    quantity.textContent = count;
    if (count <= 0) {
      addToCartBtn.style.display = "block";
      cartValueSection.style.display = "none";
    } else {
      addToCartBtn.style.display = "none";
      cartValueSection.style.display = "flex";
    }
  }
});

//cart-details

document.querySelector("#goToCartBtn").addEventListener("click", () => {
  document.querySelector("#showCart").classList.remove("hide");
  document.querySelector("#showCart").classList.add("show");

  //get selected products and update it into productsArr
  let cart = document.querySelector(".cart");
  cart.innerHTML = "";
  let productsArr = [];

  document.querySelectorAll(".card").forEach((card) => {
    let productName = card.querySelector(".productName").textContent.trim();
    let quantityVal = Number(card.querySelector(".quantity").textContent);
    let imgPath = card.querySelector("img").getAttribute("src");
    let productPrice = Number(
      card.querySelector(".price").textContent.replace(/[^\d.]/g, ""),
    );
    if (quantityVal > 0) {
      productsArr.push({
        product: productName,
        quantity: quantityVal,
        imgPath: imgPath,
        price: productPrice,
      });
    }
  });

  productsArr.forEach((product) => {
    cart.innerHTML += `
      <div class="cartProduct">
      <div class="product">
          <img src="${product.imgPath}" alt="" />
          <p class="productName">${product.product}</p>
        </div>
          <p> 
            Quantity: ${product.quantity}
          </p>
        </div>
        <div class="cartValue">
          <p><span class="material-symbols-outlined">currency_rupee</span>${product.price * product.quantity}</p>
        </div>
      `;
  });
});

//------------------------------------------------------------------------------
let closeCartBtn = document.querySelector("#card-close-button");
closeCartBtn.addEventListener("click", () => {
  document.querySelector("#showCart").classList.add("hide");
  document.querySelector("#showCart").classList.remove("show");
});
