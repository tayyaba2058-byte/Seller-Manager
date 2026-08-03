document.addEventListener("DOMContentLoaded", () => {

    // ================================
    // 1. Products Data
    // ================================

    let products = [
        { name: "Shirt",   stock: 15, price: 500,  category: "clothing" },
        { name: "Shoes",   stock: 0,  price: 1200, category: "footwear" },
        { name: "Bag",     stock: 8,  price: 800,  category: "accessories" },
        { name: "Dupatta", stock: 3,  price: 350,  category: "clothing" },
        { name: "Kurta",   stock: 0,  price: 900,  category: "clothing" }
    ];

    // ================================
    // 2. Elements Dhundho
    // ================================

    const addProductForm = document.querySelector("#addProductForm");
    const productNameInput = document.querySelector("#productName");
    const stockQuantityInput = document.querySelector("#stockQuantity");
    const priceInput = document.querySelector("#price");
    const categoryInput = document.querySelector("#category");
    const productTableBody = document.querySelector("#productTableBody");
    const checkBtn = document.querySelector("#check-btn");
    const stockOutput = document.querySelector("#stock-output");
    const checkProductInput = document.querySelector("#check-product");
    const stockInput = document.querySelector("#stock-number");

    if (!addProductForm || !productTableBody || !checkBtn ||
        !stockOutput || !checkProductInput || !stockInput) {
        console.error("Inventory script: required elements missing.");
        return;
    }

    // ================================
    // 3. Helper Functions
    // ================================

    const showMessage = (message, className) => {
        stockOutput.style.display = "block";
        stockOutput.className = className;
        stockOutput.textContent = message;
    };

    const getStatus = (stockNumber) => {
        if (stockNumber === 0) {
            return { text: "Out of Stock", className: "status-outofstock" };
        }
        if (stockNumber <= 5) {
            return { text: "Low Stock", className: "status-lowstock" };
        }
        return { text: "Available", className: "status-available" };
    };

    // ================================
    // 4. Render Inventory
    // ================================

    function renderInventory() {
        if (!productTableBody) return;

        productTableBody.innerHTML = "";

        if (products.length === 0) {
            productTableBody.innerHTML = `
                <tr>
                    <td colspan="5"
                        style="text-align:center;
                               padding:30px;
                               color:#999;">
                        Koi product nahi hai
                    </td>
                </tr>
            `;
            return;
        }

        for (let product of products) {
            const { text, className } = getStatus(product.stock);
            const row = `
                <tr>
                    <td>${product.name}</td>
                    <td>${product.stock}</td>
                    <td>Rs. ${product.price.toLocaleString()}</td>
                    <td class="${className}">${text}</td>
                    <td>
                        <button type="button"
                                class="btn-danger"
                                onclick="deleteProduct('${product.name}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
            productTableBody.innerHTML += row;
        }
    }

    // ================================
    // 5. Delete Product
    // ================================

    window.deleteProduct = function(name) {
        products = products.filter(function(p) {
            return p.name !== name;
        });
        renderInventory();
        updateInventoryStats();
    };

    // ================================
    // 6. Inventory Stats Update
    // ================================

    function updateInventoryStats() {
        let totalEl = document.querySelector("#total-products");
        let availableEl = document.querySelector("#available-count");
        let outEl = document.querySelector("#outofstock-count");
        let lowEl = document.querySelector("#lowstock-count");

        if (totalEl) totalEl.textContent = products.length;
        if (availableEl) availableEl.textContent =
            products.filter(p => p.stock > 5).length;
        if (outEl) outEl.textContent =
            products.filter(p => p.stock === 0).length;
        if (lowEl) lowEl.textContent =
            products.filter(p => p.stock > 0 && p.stock <= 5).length;
    }

    // ================================
    // 7. Add Product Form
    // ================================

    addProductForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = productNameInput.value.trim();
        const stock = parseInt(stockQuantityInput.value, 10);
        const price = parseFloat(priceInput.value);
        const category = categoryInput.value;

        if (!name) {
            alert("Product ka naam zaroori hai!");
            return;
        }
        if (Number.isNaN(stock) || stock < 0) {
            alert("Sahi stock quantity daalo!");
            return;
        }
        if (Number.isNaN(price) || price < 0) {
            alert("Sahi price daalo!");
            return;
        }
        if (!category) {
            alert("Category chunna zaroori hai!");
            return;
        }

        products.push({
            name: name,
            stock: stock,
            price: price,
            category: category
        });

        renderInventory();
        updateInventoryStats();
        addProductForm.reset();
        showMessage(`${name} inventory mein add ho gaya!`, "stock-high");
    });

    // ================================
    // 8. Stock Checker
    // ================================

    checkBtn.addEventListener("click", () => {
        const productName = checkProductInput.value.trim();
        const stockText = stockInput.value.trim();

        if (productName === "") {
            showMessage("Product ka naam likho!", "stock-out");
            return;
        }

        // Pehle products array mein dhundho
        const found = products.find(function(p) {
            return p.name.toLowerCase() === productName.toLowerCase();
        });

        if (found) {
            if (found.stock === 0) {
                showMessage(
                    `❌ ${found.name} — Out of Stock`,
                    "stock-out"
                );
            } else if (found.stock <= 5) {
                showMessage(
                    `⚠️ ${found.name} — Low Stock (${found.stock} bacha hai)`,
                    "stock-out"
                );
            } else {
                showMessage(
                    `✅ ${found.name} — In Stock (${found.stock} available)`,
                    "stock-high"
                );
            }
            return;
        }

        // Array mein nahi mila — stock number se check karo
        if (stockText === "") {
            showMessage(
                "Product nahi mila — pehle inventory mein add karo!",
                "stock-out"
            );
            return;
        }

        const stockNumber = parseInt(stockText, 10);
        if (Number.isNaN(stockNumber) || stockNumber < 0) {
            showMessage("Sahi stock number daalo!", "stock-out");
            return;
        }

        if (stockNumber === 0) {
            showMessage(
                `❌ ${productName} — Out of Stock`,
                "stock-out"
            );
        } else if (stockNumber <= 5) {
            showMessage(
                `⚠️ ${productName} — Low Stock (${stockNumber} bacha hai)`,
                "stock-out"
            );
        } else {
            showMessage(
                `✅ ${productName} — In Stock (${stockNumber} available)`,
                "stock-high"
            );
        }
    });

    // ================================
    // 9. Page Load Pe Chalao
    // ================================

    renderInventory();
    updateInventoryStats();

}); // DOMContentLoaded end
