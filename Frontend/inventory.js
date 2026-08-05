document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { name: 'Shirt', stock: 10, price: 500, category: 'Clothing' },
        { name: 'Shoes', stock: 5, price: 1200, category: 'Footwear' },
        { name: 'Bag', stock: 0, price: 800, category: 'Accessories' }
    ];

    const addProductForm = document.querySelector('#addProductForm');
    const productNameInput = document.querySelector('#productName');
    const stockQuantityInput = document.querySelector('#stockQuantity');
    const priceInput = document.querySelector('#price');
    const categoryInput = document.querySelector('#category');
    const descriptionInput = document.querySelector('#description');
    const productTableBody = document.querySelector('#productTableBody');
    const checkBtn = document.querySelector('#check-btn');
    const stockOutput = document.querySelector('#stock-output');
    const checkProductInput = document.querySelector('#check-product');
    const stockInput = document.querySelector('#stock-number');

    const ensureElement = (element, name) => {
        if (!element) {
            console.error(`Inventory script: missing element ${name}`);
        }
        return element;
    };

    ensureElement(productTableBody, '#productTableBody');
    ensureElement(addProductForm, '#addProductForm');
    ensureElement(checkBtn, '#check-btn');
    ensureElement(stockOutput, '#stock-output');
    ensureElement(checkProductInput, '#check-product');
    ensureElement(stockInput, '#stock-number');

    const getStatus = (stock) => {
        if (stock === 0) {
            return { text: 'Out of Stock', className: 'status-outofstock' };
        }
        if (stock <= 5) {
            return { text: 'Low Stock', className: 'status-lowstock' };
        }
        return { text: 'Available', className: 'status-available' };
    };

    const showMessage = (message, className = 'status-info') => {
        if (!stockOutput) return;
        stockOutput.style.display = 'block';
        stockOutput.className = className;
        stockOutput.textContent = message;
    };

    const formatPrice = (value) => {
        return Number.isFinite(value)
            ? 'Rs. ' + value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
            : 'Rs. 0';
    };

    const renderInventory = () => {
        if (!productTableBody) return;

        if (products.length === 0) {
            productTableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-row">No products available.</td>
                </tr>
            `;
            return;
        }

        productTableBody.innerHTML = products
            .map((product) => {
                const { text, className } = getStatus(product.stock);
                return `
                    <tr>
                        <td>${product.name}</td>
                        <td>${product.stock}</td>
                        <td>${formatPrice(product.price)}</td>
                        <td class="${className}">${text}</td>
                        <td>
                            <button type="button" class="btn-danger" data-product="${product.name}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            })
            .join('');
    };

    const updateInventoryStatus = () => {
        const totalEl = document.querySelector('#total-products');
        const availableEl = document.querySelector('#available-count');
        const outEl = document.querySelector('#outofstock-count');
        const lowEl = document.querySelector('#lowstock-count');

        const availableCount = products.filter((item) => item.stock > 5).length;
        const outOfStockCount = products.filter((item) => item.stock === 0).length;
        const lowStockCount = products.filter((item) => item.stock > 0 && item.stock <= 5).length;

        if (totalEl) totalEl.textContent = products.length;
        if (availableEl) availableEl.textContent = availableCount;
        if (outEl) outEl.textContent = outOfStockCount;
        if (lowEl) lowEl.textContent = lowStockCount;
    };

    const findProduct = (name) => {
        return products.find((item) => item.name.toLowerCase() === name.toLowerCase());
    };

    const deleteProduct = (name) => {
        const index = products.findIndex((item) => item.name === name);
        if (index === -1) return;
        products.splice(index, 1);
        renderInventory();
        updateInventoryStatus();
        showMessage(`${name} has been deleted.`, 'status-warning');
    };

    window.deleteProduct = deleteProduct;

    if (productTableBody) {
        productTableBody.addEventListener('click', (event) => {
            const button = event.target.closest('button[data-product]');
            if (!button) return;
            const productName = button.dataset.product;
            deleteProduct(productName);
        });
    }

    if (addProductForm) {
        addProductForm.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!productNameInput || !stockQuantityInput || !priceInput || !categoryInput) return;

            const name = productNameInput.value.trim();
            const stock = parseInt(stockQuantityInput.value, 10);
            const price = parseFloat(priceInput.value);
            const category = categoryInput.value.trim();
            const description = descriptionInput?.value.trim() || '';

            if (name === '') {
                showMessage('Product name is required.', 'status-error');
                return;
            }
            if (!Number.isInteger(stock) || stock < 0) {
                showMessage('Enter a valid stock quantity.', 'status-error');
                return;
            }
            if (!Number.isFinite(price) || price < 0) {
                showMessage('Enter a valid price.', 'status-error');
                return;
            }
            if (category === '') {
                showMessage('Please select a category.', 'status-error');
                return;
            }
            if (findProduct(name)) {
                showMessage('A product with that name already exists.', 'status-error');
                return;
            }

            products.push({ name, stock, price, category, description });
            renderInventory();
            updateInventoryStatus();
            addProductForm.reset();
            showMessage(`${name} added successfully.`, 'status-success');
        });
    }

    if (checkBtn) {
        checkBtn.addEventListener('click', () => {
            if (!checkProductInput || !stockInput) return;
            const productName = checkProductInput.value.trim();
            const stockText = stockInput.value.trim();

            if (productName === '' && stockText === '') {
                showMessage('Enter a product name or a stock number.', 'status-error');
                return;
            }

            const product = productName === '' ? null : findProduct(productName);
            if (product) {
                const { stock } = product;
                const { text, className } = getStatus(stock);
                showMessage(`${product.name} - ${text} (${stock} available)`, className);
                return;
            }

            if (productName !== '' && !product) {
                showMessage('Product not found in inventory.', 'status-error');
                return;
            }

            const stockNumber = parseInt(stockText, 10);
            if (stockText !== '' && (!Number.isInteger(stockNumber) || stockNumber < 0)) {
                showMessage('Enter a valid stock number.', 'status-error');
                return;
            }

            if (stockText !== '') {
                const { text, className } = getStatus(stockNumber);
                showMessage(`${productName || 'Unknown product'} - ${text} (${stockNumber} available)`, className);
            }
        });
    }

    renderInventory();
    updateInventoryStatus();
});
