let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

const cartList = document.getElementById("cart-list");
const totalBox = document.getElementById("total-box");
const cartGrid = document.getElementById("cartGrid");
const totalPriceElem = document.getElementById("totalPrice");

function displayCart() {
    cartGrid.innerHTML = "";

    if(cartItems.length === 0){
        cartGrid.innerHTML = "<p style='text-align:center; font-weight:bold; margin-top:20px;'>Your cart is empty!</p>";
        totalPriceElem.textContent = "0";
        return;
    }

    cartItems.forEach(item => {
        const prodDiv = document.createElement("div");
        prodDiv.classList.add("cart-item");
        prodDiv.innerHTML = `
            <img src="../${item.image}" alt="${item.name}">
            <div class="details">
                <h3>${item.name}</h3>
                <p>Price: $${item.price}</p>
                <div class="quantity-box">
                    <button class="decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
        `;
        cartGrid.appendChild(prodDiv);
    });

    updateTotal();
    attachCartEvents();
}

function updateTotal(){
    let total = cartItems.reduce((sum,item) => sum + item.price * item.quantity, 0);
    totalPriceElem.textContent = total.toFixed(2);
}

function attachCartEvents(){
    document.querySelectorAll(".increase").forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.id;
            const index = cartItems.findIndex(item => item.id === id);
            if(index !== -1) cartItems[index].quantity++;
            localStorage.setItem("cartItems", JSON.stringify(cartItems));
            displayCart();
        }
    });

    document.querySelectorAll(".decrease").forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.id;
            const index = cartItems.findIndex(item => item.id === id);
            if(index !== -1){
                cartItems[index].quantity--;
                if(cartItems[index].quantity <= 0) cartItems.splice(index, 1);
            }
            localStorage.setItem("cartItems", JSON.stringify(cartItems));
            displayCart();
        }
    });

    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.id;
            cartItems = cartItems.filter(item => item.id !== id);
            localStorage.setItem("cartItems", JSON.stringify(cartItems));
            displayCart();
        }
    });
}

displayCart();