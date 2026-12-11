
// ===================================
// DECODREAM - ADMIN DASHBOARD
// ===================================

// Load designs from LocalStorage

const defaultAdminDesigns = [
    {
        id: 1,
        title: "Modern Living Room",
        category: "Living Room",
        description: "A beautiful and comfortable modern living space.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    },
    {
        id: 2,
        title: "Cozy Minimal Bedroom",
        category: "Bedroom",
        description: "A peaceful bedroom with warm neutral colours.",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700"
    },
    {
        id: 3,
        title: "Elegant Modern Kitchen",
        category: "Kitchen",
        description: "A clean and elegant kitchen design.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56c0a?w=700"
    },
    {
        id: 4,
        title: "Luxury Living Space",
        category: "Living Room",
        description: "A stylish living room with beautiful furniture.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
    },
    {
        id: 5,
        title: "Natural Bedroom",
        category: "Bedroom",
        description: "A relaxing bedroom inspired by nature.",
        image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=700"
    },
    {
        id: 6,
        title: "Minimal Kitchen",
        category: "Kitchen",
        description: "A simple kitchen with a modern atmosphere.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700"
    }
];

let designs = JSON.parse(
    localStorage.getItem("decodream_designs")
) || defaultAdminDesigns;

// Save initial designs if no saved collection exists

if (!localStorage.getItem("decodream_designs")) {
    localStorage.setItem(
        "decodream_designs",
        JSON.stringify(designs)
    );
}


// Load users and favourites

let users = JSON.parse(
    localStorage.getItem("decodream_users")
) || [];

let favourites = JSON.parse(
    localStorage.getItem("decodream_favourites")
) || [];


// Update dashboard statistics

function updateStatistics() {

    document.getElementById("totalDesigns").textContent =
        designs.length;

    document.getElementById("totalUsers").textContent =
        users.length;

    document.getElementById("totalFavourites").textContent =
        favourites.length;
}


// Save designs

function saveDesigns() {

    localStorage.setItem(
        "decodream_designs",
        JSON.stringify(designs)
    );

}


// Add a new design

document.getElementById("designForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("designTitle").value.trim();

    const category = document.getElementById("designCategory").value;

    const description = document.getElementById("designDescription").value.trim();

    const image = document.getElementById("designImage").value.trim();

    if (!title || !category || !description || !image) {
        showAdminMessage("Please complete all fields.");
        return;
    }

    const newDesign = {
        id: designs.length > 0
            ? Math.max(...designs.map(item => item.id)) + 1
            : 1,
        title: title,
        category: category,
        description: description,
        image: image
    };

    designs.push(newDesign);

    saveDesigns();

    this.reset();

    showAdminMessage("New design added successfully!");

    displayAdminDesigns();

    updateStatistics();

});


// Display message

function showAdminMessage(message) {

    document.getElementById("adminMessage").textContent = message;

}


// Display all designs

function displayAdminDesigns() {

    const container = document.getElementById("adminDesignList");

    container.innerHTML = "";

    if (designs.length === 0) {
        container.innerHTML = "<p>No designs available.</p>";
        return;
    }

    designs.forEach(design => {

        const item = document.createElement("div");

        item.className = "admin-design-item";

        item.innerHTML = `
            <img src="${design.image}" alt="${design.title}">

            <h3>${design.title}</h3>

            <p>${design.category}</p>

            <p>${design.description}</p>

            <button
                class="admin-action"
                onclick="editDesign(${design.id})"
            >
                Edit
            </button>

            <button
                class="admin-action admin-delete"
                onclick="deleteDesign(${design.id})"
            >
                Delete
            </button>
        `;

        container.appendChild(item);

    });

}


// Edit a design

function editDesign(id) {

    const design = designs.find(item => item.id === id);

    if (!design) return;

    const newTitle = prompt("Enter new design title:", design.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert("Title cannot be empty.");
        return;
    }

    const newDescription = prompt(
        "Enter new description:",
        design.description
    );

    if (newDescription === null) return;

    if (!newDescription.trim()) {
        alert("Description cannot be empty.");
        return;
    }

    const newImage = prompt(
        "Enter new image URL:",
        design.image
    );

    if (newImage === null) return;

    if (!newImage.trim()) {
        alert("Image URL cannot be empty.");
        return;
    }

    design.title = newTitle.trim();
    design.description = newDescription.trim();
    design.image = newImage.trim();

    saveDesigns();

    displayAdminDesigns();

    showAdminMessage("Design updated successfully!");

}


// Delete a design

function deleteDesign(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this design?"
    );

    if (!confirmDelete) return;

    designs = designs.filter(item => item.id !== id);

    saveDesigns();

    displayAdminDesigns();

    updateStatistics();

    showAdminMessage("Design deleted successfully!");

}


// Display registered users

function displayAdminUsers() {

    const container = document.getElementById("adminUserList");

    container.innerHTML = "";

    if (users.length === 0) {
        container.innerHTML = "<p>No registered users yet.</p>";
        return;
    }

    users.forEach(user => {

        const item = document.createElement("div");

        item.className = "admin-user";

        item.innerHTML = `
            <strong>${user.name}</strong>
            <p>${user.email}</p>
        `;

        container.appendChild(item);

    });

}


// Load dashboard

displayAdminDesigns();

displayAdminUsers();

updateStatistics();

console.log("DecoDream Admin Dashboard loaded!");
