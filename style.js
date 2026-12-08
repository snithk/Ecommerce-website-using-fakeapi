
const ac = document.getElementById("continer");
const url = "https://fakestoreapi.com/products";


let maindata = [];
let minidata = [];

let array1 = null;
let checkbox2 = [];

let searchText = "";
let dropdownValue = "";
let maxPrice = Infinity;



async function promise1() {

    let a = await fetch(url);
    let b = await a.json();

    maindata = b;

    minidata = [...maindata];

    pagebutton();
}

promise1();


function applyFilters() {

    minidata = maindata.filter((product) => {

  
        let radioCheck =
            array1 === null ||
            product.category === array1;


     
        let checkboxCheck =
            checkbox2.length === 0 ||
            checkbox2.includes(product.category);



        let searchCheck =
            product.title.toLowerCase().includes(searchText);



        let dropdownCheck =
            dropdownValue === "" ||
            product.category === dropdownValue;


   
        let priceCheck =
            product.price <= maxPrice;


       
        return radioCheck &&
               checkboxCheck &&
               searchCheck &&
               dropdownCheck &&
               priceCheck;
    });

  
    pagebutton();
}


function pagebutton() {

    let len = Math.ceil(minidata.length / 6);

    let a = document.getElementById("button1");

    a.innerHTML = "";

    for (let i = 1; i <= len; i++) {

        a.innerHTML += `
            <button onclick="diplay1to5(${i})">${i}</button>
        `;
    }

    if (len > 0) {
        diplay1to5(1);
    } else {
        ac.innerHTML = "No products found";
    }
}



function diplay1to5(i) {

    ac.innerHTML = "";

    let data = minidata.slice((i - 1) * 6, i * 6);

    product_data(data);
}



function product_data(e) {

    for (let data of e) {

        ac.innerHTML += `
            <div class="card">

                <img src="${data.image}" alt="${data.title}" onclick="openProduct(${data.id})">

                <h2 onclick="openProduct(${data.id})">${data.title}</h2>

                <h3>⭐${data.rating.rate}</h3>

                <h3>$${data.price}</h3>

                <button onclick="addToCart(${data.id})">Buy Now</button>

            </div>
        `;
    }
}






function handleclick(e) {

    if (array1 === e) {

        array1 = null;

        document.querySelectorAll('input[type="radio"]').forEach((radio) => {
            radio.checked = false;
        });

    } else {

        array1 = e;
    }

    applyFilters();
}



function search_bar() {

    let c = document.getElementById("search-bar").value;

    searchText = c.toLowerCase();

    applyFilters();
}



function checkbox(e) {

    if (checkbox2.includes(e)) {

        let a = checkbox2.indexOf(e);

        checkbox2.splice(a, 1);

    } else {

        checkbox2.push(e);
    }

    applyFilters();
}


function dropdownlist() {

    dropdownValue = document.getElementById("category1").value;

    applyFilters();
}



function pageniation() {

    let r = document.getElementById("range").value;

    document.getElementById("rangedata").innerText = r;

    maxPrice = Number(r);

    applyFilters();
}



// Cart

const cartDialog = document.getElementById("cart-dialog");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

renderCart();


function addToCart(id) {

    let product = minidata.find((p) => p.id === id);

    let item = cart.find((c) => c.id === id);

    if (item) {

        item.qty++;

    } else {

        cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 });
    }

    renderCart();
}



function changeQty(id, amount) {

    let item = cart.find((c) => c.id === id);

    item.qty += amount;

    // Going below 1 removes the item
    if (item.qty < 1) {

        removeFromCart(id);

        return;
    }

    renderCart();
}



function removeFromCart(id) {

    cart = cart.filter((c) => c.id !== id);

    renderCart();
}



function renderCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    let items = document.getElementById("cart-items");

    let count = cart.reduce((sum, c) => sum + c.qty, 0);

    let total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

    document.getElementById("cart-count").innerText = count;

    if (cart.length === 0) {

        items.innerHTML = `<p class="cart-empty">Your cart is empty</p>`;

        document.getElementById("cart-total").innerText = "";

        return;
    }

    items.innerHTML = "";

    for (let c of cart) {

        items.innerHTML += `
            <div class="cart-item">

                <img src="${c.image}" alt="${c.title}">

                <div class="cart-item-details">
                    <h3>${c.title}</h3>
                    <p>Price: $${c.price}</p>
                    <div class="cart-qty">
                        <button onclick="changeQty(${c.id}, -1)" aria-label="Decrease quantity">-</button>
                        <span>${c.qty}</span>
                        <button onclick="changeQty(${c.id}, 1)" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${c.id})">Remove</button>
                </div>

            </div>
        `;
    }

    document.getElementById("cart-total").innerText = `Total: $${total.toFixed(2)}`;
}



function openCart() {

    if (!cartDialog.open) cartDialog.showModal();
}



function closeCart(event) {

    // A click on the dialog itself (not its contents) means the backdrop was clicked
    if (event && event.target !== cartDialog) return;

    cartDialog.close();
}



// Product details popup

const productModal = document.getElementById("product-modal");


function openProduct(id) {

    let p = maindata.find((product) => product.id === id);

    document.getElementById("modal-body").innerHTML = `
        <div class="modal-product">

            <img src="${p.image}" alt="${p.title}">

            <div class="modal-details">
                <p class="modal-category">${p.category}</p>
                <h2 id="modal-title">${p.title}</h2>
                <p class="modal-rating">⭐${p.rating.rate} (${p.rating.count} reviews)</p>
                <p class="modal-price">$${p.price}</p>
                <p class="modal-description">${p.description}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>

        </div>
    `;

    if (!productModal.open) productModal.showModal();
}


productModal.querySelector(".modal-close").addEventListener("click", () => productModal.close());

// A click on the dialog itself (not its contents) means the backdrop was clicked
productModal.addEventListener("click", (event) => {

    if (event.target === productModal) productModal.close();
});
