
// ===================================
// DECODREAM - JAVASCRIPT
// ===================================

// 1. INTERIOR DESIGN DATA

let designs = JSON.parse(
    localStorage.getItem("decodream_designs")
) || [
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

if (!localStorage.getItem("decodream_designs")) {
    localStorage.setItem(
        "decodream_designs",
        JSON.stringify(designs)
    );
}

// 2. GET SAVED FAVOURITES

let favourites = JSON.parse(
    localStorage.getItem("decodream_favourites")
) || [];


// 3. CREATE SEARCH AND FILTER CONTROLS

const designContainer = document.getElementById("designContainer");

const controls = document.createElement("div");

controls.className = "design-controls";

controls.innerHTML = `
    <input
        type="text"
        id="searchInput"
        placeholder="Search interior designs..."
    >

    <select id="categoryFilter">
        <option value="All">All Rooms</option>
        <option value="Living Room">Living Room</option>
        <option value="Bedroom">Bedroom</option>
        <option value="Kitchen">Kitchen</option>
        <option value="Study Table">Study Table</option>
    </select>
`;

designContainer.parentElement.insertBefore(
    controls,
    designContainer
);


// 4. DISPLAY DESIGN CARDS

function displayDesigns(list) {

    designContainer.innerHTML = "";

    if (list.length === 0) {
        designContainer.innerHTML =
            "<p>No designs found. Try another search.</p>";
        return;
    }

    list.forEach(design => {

        const isFavourite = favourites.includes(design.id);

        const card = document.createElement("div");

        card.className = "design-card";

        card.innerHTML = `
            <img src="${design.image}" alt="${design.title}">

            <div class="design-info">

                <h3>${design.title}</h3>

                <p>${design.category}</p>

                <p>${design.description}</p>

                <button
                    class="favorite-btn"
                    onclick="toggleFavourite(${design.id})"
                >
                    ${isFavourite ? "❤️ Saved" : "♡ Add to Favourites"}
                </button>

            </div>
        `;

        designContainer.appendChild(card);
    });
}


// 5. ADD OR REMOVE FAVOURITES

function toggleFavourite(id) {

    if (favourites.includes(id)) {

        favourites = favourites.filter(item => item !== id);

    } else {

        favourites.push(id);

    }

    localStorage.setItem(
        "decodream_favourites",
        JSON.stringify(favourites)
    );

    filterDesigns();
}


// 6. SEARCH AND CATEGORY FILTER

function filterDesigns() {

    const searchInput = document.getElementById("searchInput");

    const categoryFilter = document.getElementById("categoryFilter");

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredDesigns = designs.filter(design => {

        const matchesSearch =
            design.title.toLowerCase().includes(searchText) ||
            design.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            design.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayDesigns(filteredDesigns);
}


// 7. CONNECT SEARCH AND FILTER

document.getElementById("searchInput")
    .addEventListener("input", filterDesigns);

document.getElementById("categoryFilter")
    .addEventListener("change", filterDesigns);


// 8. DISPLAY INITIAL DESIGNS

displayDesigns(designs);

console.log("DecoDream website loaded successfully!");


// ===================================
// 9. USER REGISTRATION AND LOGIN
// ===================================

// Get saved accounts

let users = JSON.parse(
    localStorage.getItem("decodream_users")
) || [];

// Get currently logged-in user

let currentUser = JSON.parse(
    localStorage.getItem("decodream_currentUser")
);

// Registration

document.getElementById("registerForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        showAuthMessage("This email is already registered.");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem(
        "decodream_users",
        JSON.stringify(users)
    );

    showAuthMessage("Registration successful! Please log in.");

    document.getElementById("registerForm").reset();
});


// Login

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const foundUser = users.find(
        user => user.email === email &&
                user.password === password
    );

    if (foundUser) {

        currentUser = {
            name: foundUser.name,
            email: foundUser.email
        };

        localStorage.setItem(
            "decodream_currentUser",
            JSON.stringify(currentUser)
        );

        showAuthMessage("Login successful!");

        displayUser();

        document.getElementById("loginForm").reset();

    } else {

        showAuthMessage("Incorrect email or password.");

    }
});


// Show message

function showAuthMessage(message) {

    document.getElementById("authMessage").textContent = message;

}


// Display logged-in user

function displayUser() {

    const userArea = document.getElementById("userArea");

    if (currentUser) {

        userArea.innerHTML = `
            <p>Welcome, ${currentUser.name}!</p>
            <button onclick="logoutUser()">Logout</button>
        `;

    } else {

        userArea.innerHTML = "";

    }

}


// Logout

function logoutUser() {

    localStorage.removeItem("decodream_currentUser");

    currentUser = null;

    displayUser();

    showAuthMessage("You have logged out.");

}


// Restore login after refreshing

displayUser();
