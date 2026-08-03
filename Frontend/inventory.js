document.addEventListener("DOMContentLoaded", () => {
    let products=[
        { name: "Shirt", stock: 10, price: 500 },
        { name: "Shoes", stock: 5, price: 1200 },
        { name: "Bag", stock: 0, price: 800 }
    ];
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

    const createRow = ({ name, stock, price }) => {
        const { text, className } = getStatus(stock);
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${name}</td>
            <td>${stock}</td>
            <td>${price.toFixed(2)}</td>
            <td class="${className}">${text}</td>
            <td><button type="button" class="delete-button">Delete</button></td>
        `;
        return row;
    };

    const addDeleteHandler = (row) => {
        const button = row.querySelector(".delete-button");
        if (button) {
            button.addEventListener("click", () => row.remove());
        }
    };

    const findProductRow = (productName) => {
        const normalized = productName.toLowerCase();
        return Array.from(productTableBody.querySelectorAll("tr")).find((row) => {
            const cell = row.querySelector("td");
            return cell && cell.textContent.trim().toLowerCase() === normalized;
        });
    };

    if (!addProductForm || !productTableBody || !checkBtn || !stockOutput || !checkProductInput || !stockInput) {
        console.error("Inventory script: required elements are missing.");
        return;
    }

    addProductForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = productNameInput.value.trim();
        const stock = parseInt(stockQuantityInput.value, 10);
        const price = parseFloat(priceInput.value);
        const category = categoryInput.value;

        if (!name) {
            alert("Product name is required.");
            return;
        }
        if (Number.isNaN(stock) || stock < 0) {
            alert("Enter a valid stock quantity.");
            return;
        }
        if (Number.isNaN(price) || price < 0) {
            alert("Enter a valid price.");
            return;
        }
        if (!category) {
            alert("Please select a category.");
            return;
        }

        const newRow = createRow({ name, stock, price });
        productTableBody.appendChild(newRow);
        addDeleteHandler(newRow);
        addProductForm.reset();
        showMessage(`${name} added to inventory.`, "stock-high");
    });

    checkBtn.addEventListener("click", () => {
        const productName = checkProductInput.value.trim();
        const stockText = stockInput.value.trim();

        if (productName === "") {
            showMessage("Product ka naam likho!", "stock-out");
            return;
        }

        const row = findProductRow(productName);
        if (row) {
            const stockValue = parseInt(row.querySelectorAll("td")[1].textContent, 10);
            if (stockValue === 0) {
                showMessage(`${productName} - Out of stock`, "stock-out");
            } else if (stockValue <= 5) {
                showMessage(`${productName} - Low Stock (${stockValue} available)`, "stock-out");
            } else {
                showMessage(`${productName} - In stock (${stockValue} available)`, "stock-high");
            }
            return;
        }

        if (stockText === "") {
            showMessage("Product not found. Add the product before checking stock.", "stock-out");
            return;
        }

        const stockNumber = parseInt(stockText, 10);
        if (Number.isNaN(stockNumber) || stockNumber < 0) {
            showMessage("Sahi stock number daalo!", "stock-out");
            return;
        }

        if (stockNumber === 0) {
            showMessage(`${productName} - Out of stock`, "stock-out");
        } else if (stockNumber <= 5) {
            showMessage(`${productName} - Low Stock (${stockNumber} available)`, "stock-out");
        } else {
            showMessage(`${productName} - In stock (${stockNumber} available)`, "stock-high");
        }
    });

    productTableBody.querySelectorAll("tr").forEach(addDeleteHandler);
});
