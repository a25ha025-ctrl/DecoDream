
// ===================================
// DECODREAM - FAVOURITES PAGE
// ===================================

// Default designs
const defaultDesigns = [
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


// ===================================
// GET ALL DESIGNS
// ===================================

function getAllDesigns() {

    const savedDesigns = JSON.parse(
        localStorage.getItem("decodream_designs")
    ) || [];

    // Add saved designs and avoid duplicate IDs
    const designsMap = new Map();

    defaultDesigns.forEach(design => {
        designsMap.set(String(design.id), design);
    });

    savedDesigns.forEach(design => {
        designsMap.set(String(design.id), design);
    });

    return Array.from(designsMap.values());
}


// ===================================
// GET FAVOURITES
// ===================================

let favourites = JSON.parse(
    localStorage.getItem("decodream_favourites")
) || [];


// ===================================
// DISPLAY FAVOURITES
// ===================================

function displayFavourites() {

    const container = document.getElementById("favouriteContainer");

    if (!container) {
        console.error("Favourite container not found!");
        return;
    }

    container.innerHTML = "";

    // Get all available designs
    const allDesigns = getAllDesigns();

    // Find favourite designs
    const savedDesigns = allDesigns.filter(design =>
        favourites.some(id => String(id) === String(design.id))
    );

    // Empty favourites message
    if (savedDesigns.length === 0) {

        container.innerHTML = `
            <div style="
                text-align:center;
                grid-column:1/-1;
                padding:50px 20px;
            ">
                <h2>♡</h2>
                <h3>No Favourite Designs Yet!</h3>
                <p>
                    You haven't saved any favourite designs.
                    Explore our beautiful designs and add your favourites!
                </p>
                <a href="designs.html" class="explore-btn">
                    Explore Designs
                </a>
            </div>
        `;

        return;
    }

    // Create design cards
    savedDesigns.forEach(design => {

        const card = document.createElement("div");

        card.className = "design-card";

        card.innerHTML = `
            <img
                src="${design.image}"
                alt="${design.title}"
                onerror="this.src='https://placehold.co/600x400?text=Image+Not+Available'"
            >

            <div class="design-info">

                <h3>${design.title}</h3>

                <p class="category">
                    ${design.category}
                </p>

                <p>
                    ${design.description}
                </p>

                <button
                    class="favorite-btn"
                    onclick="removeFavourite('${design.id}')"
                >
                    ❤️ Remove Favourite
                </button>

            </div>
        `;

        container.appendChild(card);

    });

}


// ===================================
// REMOVE FAVOURITE
// ===================================

function removeFavourite(id) {

    favourites = favourites.filter(
        item => String(item) !== String(id)
    );

    localStorage.setItem(
        "decodream_favourites",
        JSON.stringify(favourites)
    );

    displayFavourites();

}


// ===================================
// PAGE LOAD
// ===================================

document.addEventListener("DOMContentLoaded", function() {

    favourites = JSON.parse(
        localStorage.getItem("decodream_favourites")
    ) || [];

    displayFavourites();

});
