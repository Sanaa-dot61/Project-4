const searchSelect = document.querySelector(".search-select");
const searchInput = document.querySelector(".search-input");

const allCards = Array.from(document.querySelectorAll(".card"));

function filterCards() {
    const searchType = searchSelect.value;
    const query = searchInput.value.trim().toLowerCase();

    if (!searchType || query === "") {
        allCards.forEach(card => card.style.display = "block");
        return;
    }

    allCards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.querySelector(".category").textContent.toLowerCase();

        if (searchType === "Search by Product Name") {
            card.style.display = name.includes(query) ? "block" : "none";
        } else if (searchType === "Search by Category") {
            card.style.display = category.includes(query) ? "block" : "none";
        }
    });
}

searchInput.addEventListener("input", filterCards);
searchSelect.addEventListener("change", filterCards);

let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
const headerButtons = document.querySelector(".header-buttons");

let currentUser = localStorage.getItem("loggedInUser");

if(currentUser){
    headerButtons.innerHTML = `
        <span class="hello-user" style="">Hello, ${currentUser}</span>
        <button class="fav icon-btn" onclick="window.location.href='pages/favorites.html'">
            <i class="fas fa-heart" style="color: #ee1717;"></i>
        </button>
        <button class="cart icon-btn">
            <i class="fas fa-shopping-cart" style="color: #ffffff;"></i>
            <span id="cart-count" style="color: white;">0</span>
        </button>
        <button class="logout">Log Out</button>
    `;

    const style = document.createElement('style');
    style.innerHTML = `
        .hello-user {
            cursor: pointer;
            display: inline-block;
            margin-right: -5px;
            transition: transform 0.4s ease, text-shadow 0.4s ease;
            font-weight: bold;
        }

        .hello-user:hover {
            transform: translateZ(20px) scale(1.1);
            text-shadow: 0 6px 15px rgba(0,0,0,0.3);
            color: #ee1717;
        }
        .fav {
            margin-right: -20px;
        }
        .icon-btn {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 20px;
            transition: transform 0.2s, filter 0.2s;
        }
        .icon-btn:hover {
            transform: scale(1.2);
            filter: drop-shadow(0 0 5px rgba(0,0,0,0.5));
        }
        .cart-dropdown {
            font-family: Arial, sans-serif;
        }
        .cart-dropdown div {
            border-bottom: 1px solid #ddd;
            padding: 8px 5px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .cart-dropdown button {
            width: 25px;
            height: 25px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            background: #eee;
            margin: 0 3px;
        }
        .cart-dropdown button:hover {
            background: #ccc;
        }
    `;
    document.head.appendChild(style);

    document.querySelector(".logout").addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.backgroundColor = "rgba(0,0,0,0.5)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.opacity = "0";
        overlay.style.transition = "opacity 0.3s";
        document.body.appendChild(overlay);

        const box = document.createElement("div");
        box.style.background = "#fff";
        box.style.padding = "40px";
        box.style.borderRadius = "15px";
        box.style.textAlign = "center";
        box.style.width = "400px";
        box.style.height = "150px";
        box.style.boxShadow = "0 50px 50px rgba(0,0,0,0.3)";
        box.style.transform = "scale(0.5)";
        box.style.transition = "transform 0.4s ease, opacity 0.4s ease";
        box.innerHTML = `
            <p style="margin-bottom:25px; font-size:18px; font-weight:500;">Are you sure you want to log out?</p>
            <button id="confirmLogout" style="
                width:120px; margin-right:12px; padding:10px 0; 
                border:none; background:black; color:white; 
                border-radius:6px; cursor:pointer;
                transition: transform 0.2s, box-shadow 0.2s;">Yes</button>
            <button id="cancelLogout" style="
                width:120px; padding:10px 0; border:none; background:gray; color:white;
                border-radius:6px; cursor:pointer;
                transition: transform 0.2s, box-shadow 0.2s;">Cancel</button>
        `;
        overlay.appendChild(box);

        setTimeout(() => {
            overlay.style.opacity = "1";
            box.style.transform = "scale(1)";
        }, 10);

        const confirmBtn = document.getElementById("confirmLogout");
        confirmBtn.addEventListener("click", () => {
            localStorage.removeItem("loggedInUser");
            box.innerHTML = `<p style="font-size:18px; font-weight:500;">Logged out successfully!</p>`;
            setTimeout(() => {
                overlay.remove();
                location.reload();
            }, 1500);
        });

        const cancelBtn = document.getElementById("cancelLogout");
        cancelBtn.addEventListener("click", () => {
            box.style.transform = "scale(0.5)";
            overlay.style.opacity = "0";
            setTimeout(() => overlay.remove(), 400);
        });

        [confirmBtn, cancelBtn].forEach(btn => {
            btn.addEventListener("mouseenter", () => {
                btn.style.transform = "scale(1.1)";
                btn.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
            });
            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "scale(1)";
                btn.style.boxShadow = "none";
            });
        });
    });
}

const cartCountElem = document.getElementById('cart-count');
function updateCartCount(){
    const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElem.textContent = totalQuantity;
}

const cartButtons = document.querySelectorAll(".cart-btn");
cartButtons.forEach(btn => {
    const productId = btn.dataset.id;
    const productName = btn.dataset.name;
    const productPrice = parseFloat(btn.dataset.price);

    const existing = cartItems.find(item => item.id === productId);
    if(existing){
        btn.textContent = "Remove from Cart";
        btn.style.backgroundColor = "red";
        btn.style.color = "white";
    }

    btn.addEventListener("click", () => {
    if(!currentUser){
        alert('Please log in first!');
        window.location.href = "pages/login.html";
        return;
    }

    const index = cartItems.findIndex(item => item.id === productId);
    if(index === -1){
        const productImg = btn.dataset.img;
        cartItems.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1,
            image: productImg
        });
        btn.textContent = "Remove from Cart";
        btn.style.backgroundColor = "red";
        btn.style.color = "white";
    } else {
        cartItems.splice(index, 1);
        btn.textContent = "Add to Cart";
        btn.style.backgroundColor = "";
        btn.style.color = "";
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    updateCartCount();
    updateDropdown();
});

});

updateCartCount();

const heartButtons = document.querySelectorAll(".heart");
heartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        if(!currentUser){
            window.location.href = "pages/login.html";
        } else {
            console.log("Product added to favorites");
        }
    });
});

const cartBtn = document.querySelector(".cart");
const dropdown = document.createElement("div");
dropdown.classList.add("cart-dropdown");
dropdown.style.position = "absolute";
dropdown.style.top = "40px";
dropdown.style.right = "0";
dropdown.style.background = "#fff";
dropdown.style.width = "300px";
dropdown.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
dropdown.style.borderRadius = "10px";
dropdown.style.padding = "10px";
dropdown.style.display = "none";
dropdown.style.zIndex = "1000";
document.body.appendChild(dropdown);

function updateDropdown(){
    dropdown.innerHTML = "";
    if(cartItems.length === 0){
        dropdown.innerHTML = "<p style='text-align:center; padding:10px; font-weight: bold;'>Your cart is empty</p>";
        return;
    }

    cartItems.forEach(item => {
        const prod = document.createElement("div");
        prod.style.display = "flex";
        prod.style.justifyContent = "space-between";
        prod.style.alignItems = "center";
        prod.style.padding = "5px 0";
        prod.innerHTML = `
            <span>${item.name}</span>
            <span>$${item.price}</span>
            <div>
                <button class="decrease" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="increase" data-id="${item.id}">+</button>
            </div>
        `;
        dropdown.appendChild(prod);
    });

    const seeAll = document.createElement("button");
    seeAll.textContent = "See All";
    seeAll.style.width = "100%";
    seeAll.style.height = "50px";
    seeAll.style.padding = "10px";
    seeAll.style.marginTop = "10px";
    seeAll.style.background = "#000";
    seeAll.style.color = "#fff";
    seeAll.style.border = "none";
    seeAll.style.borderRadius = "6px";
    seeAll.style.cursor = "pointer";
    seeAll.addEventListener("click", () => {
        window.location.href = "pages/cart.html";
    });
    dropdown.appendChild(seeAll);
}

cartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === "none" ? "block" : "none";
    updateDropdown();
});

document.addEventListener("click", () => {
    dropdown.style.display = "none";
});

dropdown.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    if(!id) return;

    const index = cartItems.findIndex(item => item.id === id);
    if(index === -1) return;

    if(e.target.classList.contains("increase")){
        cartItems[index].quantity++;
    }
    else if(e.target.classList.contains("decrease")){
        cartItems[index].quantity--;
        if(cartItems[index].quantity <= 0){
            cartItems.splice(index, 1);
        }
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    updateCartCount();
    updateDropdown();
});
let favoritesItems = JSON.parse(localStorage.getItem("favoritesItems")) || [];

document.querySelectorAll(".heart i").forEach(heart => {
    const card = heart.closest(".card");
    const id = card.querySelector(".cart-btn").dataset.id;

    if(favoritesItems.some(item => item.id === id)){
        heart.classList.remove("far");
        heart.classList.add("fas");
        heart.style.color = "#ee1717";
    }

    heart.onclick = () => {
        const productName = card.querySelector("h3").textContent;
        const productType = card.querySelector(".category").textContent.replace("Category: ","");
        const productPrice = parseFloat(card.querySelector(".price").textContent.replace("Price: $",""));
        const productImg = card.querySelector("img").src;

        const exists = favoritesItems.find(item => item.id === id);

        if(exists){
            favoritesItems = favoritesItems.filter(item => item.id !== id);
            heart.classList.remove("fas");
            heart.classList.add("far");
            heart.style.color = "#000000";
        } 
        else {
            favoritesItems.push({
                id: id,
                name: productName,
                type: productType,
                price: productPrice,
                image: productImg
            });
            heart.classList.remove("far");
            heart.classList.add("fas");
            heart.style.color = "#ee1717";
        }

        localStorage.setItem("favoritesItems", JSON.stringify(favoritesItems));
    };
});
const hearts = document.querySelectorAll(".heart");

hearts.forEach(heart => {
    const id = heart.dataset.id;
    let favorites = JSON.parse(localStorage.getItem("favoritesItems")) || [];
    if(favorites.find(item => item.id === id)){
        heart.innerHTML = '<i class="fas fa-heart" style="color:#ee1717;"></i>';
    }
    heart.onclick = () => {
        let favorites = JSON.parse(localStorage.getItem("favoritesItems")) || [];
        const index = favorites.findIndex(item => item.id === id);
        if(index === -1){
            favorites.push({
                id: id,
                name: heart.dataset.name,
                price: heart.dataset.price,
                image: `images/${id}.jpg`
            });
            heart.innerHTML = '<i class="fas fa-heart" style="color:#ee1717;"></i>';
        } else {
            favorites.splice(index, 1);
            heart.innerHTML = '<i class="far fa-heart" style="color:#000000;"></i>';
        }
        localStorage.setItem("favoritesItems", JSON.stringify(favorites));
    }
});
