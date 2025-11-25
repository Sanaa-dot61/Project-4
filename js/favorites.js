let favoritesItems = JSON.parse(localStorage.getItem("favoritesItems")) || [];
const favoritesGrid = document.getElementById("favoritesGrid");

function displayFavorites() {
    favoritesGrid.innerHTML = "";
    if (favoritesItems.length === 0) {
        favoritesGrid.innerHTML = `
            <p style="text-align:center; font-weight: bold; font-size:20px; grid-column:1/3;">
                No Favorite Items Yet
            </p>`;
        return;
    }
    favoritesItems.forEach(item => {
        const box = document.createElement("div");
        box.classList.add("favorite-item");
        box.innerHTML = `
            <img src="../${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="price">Price: $${item.price}</p>
            <span class="remove-fav" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </span>
        `;
        favoritesGrid.appendChild(box);
    });

    attachRemoveEvents();
}

function attachRemoveEvents() {
    document.querySelectorAll(".remove-fav").forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.id;
            favoritesItems = favoritesItems.filter(item => item.id !== id);

            localStorage.setItem("favoritesItems", JSON.stringify(favoritesItems));
            displayFavorites();
        };
    });
}

displayFavorites();
