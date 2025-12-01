// Categories + Product Lists
const categories = {
    "Mens Wear": ["Shirt", "Jeans", "T-Shirt", "Jacket", "Kurta", "Sweatshirt", "Blazer", "Shorts", "Track Pant", "Hoodie"],
    "Womens Wear": ["Saree", "Kurti", "Top", "Leggings", "Gown", "Skirt", "Jeans", "Tunic", "Jacket", "T-Shirt"],
    "Cosmetics": ["Foundation", "Lipstick", "Kajal", "Mascara", "Compact", "Primer", "Serum", "Blush", "Highlighter", "Perfume"],
    "Foot Wear": ["Sneakers", "Heels", "Sandals", "Sports Shoes", "Boots", "Loafers", "Flip Flops", "Formal Shoes", "Slippers", "Crocs"],
    "Watches": ["Smartwatch", "Casual Watch", "Analog Watch", "Sports Watch", "Women Watch", "Luxury Watch", "Digital Watch", "Kids Watch", "Metal Strap", "Leather Strap"],
    "Gadgets": ["Earbuds", "Smartphone", "Tablet", "Laptop", "Speaker", "Powerbank", "Keyboard", "Mouse", "Camera", "Smart TV"],
    "Books": ["Novel", "Fiction", "Science", "Biography", "Kids Book", "Motivation", "Comics", "History", "Poetry", "Education"],
    "Grocery": ["Rice", "Wheat", "Sugar", "Oil", "Tea", "Spices", "Biscuits", "Snacks", "Pulses", "Dry Fruits"]
};

const container = document.getElementById("product-container");

// Generate categories dynamically
Object.keys(categories).forEach(cat => {
    const section = document.createElement("section");
    section.className = "category-section";
    section.id = cat.toLowerCase().replace(" ", "");

    let html = `<h2>${cat}</h2><div class='products'>`;

    categories[cat].forEach((item, index) => {
        html += `
            <div class="product">
                <img src="https://via.placeholder.com/220x180?text=${item}" alt="${item}">
                <h3>${item}</h3>
                <p>₹ ${(index + 1) * 200}</p>
            </div>
        `;
    });

    html += "</div>";
    section.innerHTML = html;
    container.appendChild(section);
});
