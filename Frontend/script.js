document.addEventListener('DOMContentLoaded', () => {
    let products = [
        { 
            name: 'Shirt',
            stock: 10,
            price: 500,
            category: 'Clothing'
        },
        { 
            name: 'Shoes', 
            stock: 5, 
            price: 1200,
            category: 'Footwear'
        },
        { 
            name: 'Bag', 
            stock: 0, 
            price: 800,
            category: 'Accessories'
        },
        { 
            name: 'Watch', 
            stock: 5, 
            price: 20000,
            category: 'Accessories'
        },
        {
            name: 'perfume',
            stock: 20,
            price: 4500,
            category: 'Accessories'
        },
        {
            name: 'Sunglasses',
            stock: 15,
            price: 3500,
            category: 'Accessories'
        }
    ];
    const messageBox = document.getElementById('message-box');
    const greetBtn = document.getElementById('greet-btn');
    const greetOutput = document.getElementById('greet-output');
    const greetInput = document.getElementById('demo-customer-name');
    const orderForm = document.getElementById('order-form');
    const formOutput = document.getElementById('form-output');
    const whatsappOutput = document.getElementById('whatsapp-output');
    const messageText = document.getElementById('message-text');
    const previewPlaceholder = document.getElementById('preview-placeholder');
    const copyBtn = document.getElementById('copy-btn');
    const searchInput = document.getElementById('search-input');
    const ordersTableBody = document.getElementById('Orders-body');
    const orderCount = document.getElementById('order-count');

    const initialOrders = [
        {
            id: 1,
            customer: 'Sara Ahmed',
            phone: '030072639238',
            product: 'Shirt',
            quantity: 2,
            price: 500,
            status: 'confirmed',
            city: 'Lahore'
        },
        {
            id: 2,
            customer: 'Ali Khan',
            phone: '0397654325678',
            product: 'Shoes',
            quantity: 1,
            price: 1200,
            status: 'shipped',
            city: 'Karachi'
        },
        {
            id: 3,
            customer: 'Ayesha',
            phone: '03123456789',
            product: 'Bag',
            quantity: 1,
            price: 800,
            status: 'pending',
            city: 'Islamabad'
        }
    ];

    const orders = [...initialOrders];

    if (messageBox) {
        messageBox.innerHTML = '<strong>Welcome!</strong> Seller Manager';
        Object.assign(messageBox.style, {
            color: 'green',
            fontSize: '20px'
        });
        messageBox.classList.add('highlight');
        setTimeout(() => messageBox.classList.remove('highlight'), 800);
    }

    if (greetBtn && greetInput && greetOutput) {
        greetBtn.addEventListener('click', () => {
            const nameValue = greetInput.value.trim();

            if (nameValue === '') {
                greetOutput.textContent = 'Pehle naam likho';
                greetOutput.style.color = 'red';
                return;
            }

            greetOutput.textContent = `Khush amdeed, ${nameValue}!`;
            greetOutput.style.color = 'green';
        });
    }

    const showMessage = (message, isError = false) => {
        if (!formOutput) {
            return;
        }

        formOutput.textContent = message;
        formOutput.style.color = isError ? 'red' : 'green';
        formOutput.style.backgroundColor = isError ? '#ffe0e0' : '#e0ffe0';
        formOutput.style.padding = '10px';
        formOutput.style.borderRadius = '5px';
    };

    if (orderForm) {
        orderForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const customerName = orderForm.querySelector('input[name="customer-name"]')?.value.trim() || '';
            const phone = orderForm.querySelector('input[name="customer-phone"]')?.value.trim() || '';
            const product = orderForm.querySelector('select[name="product"]')?.value || '';
            const quantity = Number(orderForm.querySelector('input[name="quantity"]')?.value || 0);
            const price = Number(orderForm.querySelector('input[name="price"]')?.value || 0);
            const city = orderForm.querySelector('input[name="city"]')?.value.trim() || 'Unspecified';
            const status = orderForm.querySelector('select[name="status"]')?.value || 'pending';
            const notes = orderForm.querySelector('textarea[name="notes"]')?.value.trim() || 'No notes';

            if (!customerName) {
                showMessage('Customer ka naam zaroori hai!', true);
                return;
            }

            if (!phone) {
                showMessage('Phone number zaroori hai!', true);
                return;
            }

            if (!product) {
                showMessage('Product chunna zaroori hai!', true);
                return;
            }

            if (quantity <= 0) {
                showMessage('Quantity 1 se zyada honi chahiye!', true);
                return;
            }

            if (price <= 0) {
                showMessage('Price valid hona chahiye!', true);
                return;
            }

            const total = quantity * price;
            const newOrder = {
                id: Date.now(),
                customer: customerName,
                phone,
                product: product.charAt(0).toUpperCase() + product.slice(1),
                quantity,
                price,
                status,
                city: city ||'Unspecified'
            };

            orders.unshift(newOrder);
            showMessage(`Order confirm! ${customerName} ka total: Rs. ${total}`);
            renderOrders();
            orderForm.reset();

            if (whatsappOutput && messageText && previewPlaceholder) {
                previewPlaceholder.hidden = true;
                messageText.hidden = false;
                messageText.textContent = `Hello ${customerName}, your ${newOrder.product} order is ${status}. Quantity: ${quantity}. Total: Rs. ${total}. Notes: ${notes}`;
            }
        });

        orderForm.addEventListener('reset', () => {
            if (formOutput) {
                formOutput.textContent = '';
                formOutput.style.backgroundColor = 'transparent';
                formOutput.style.padding = '0';
            }
            if (whatsappOutput && messageText && previewPlaceholder) {
                previewPlaceholder.hidden = false;
                messageText.hidden = true;
                messageText.textContent = '';
            }
        });
    }

    if (copyBtn && messageText) {
        copyBtn.addEventListener('click', async () => {
            try {
                if (!messageText.textContent) {
                    throw new Error('No message to copy');
                }

                await navigator.clipboard.writeText(messageText.textContent);
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy karo';
                }, 1500);
            } catch (error) {
                console.error('Copy failed:', error);
                copyBtn.textContent = 'Copy failed';
            }
        });
    }

    const totalRevenue = orders.reduce((sum, order) => sum + Number(order.price) * Number(order.quantity || 0), 0);
    console.log('Total Revenue: Rs.', totalRevenue);

    function renderOrders(searchText = '') {
        if (!ordersTableBody || !orderCount) {
            return;
        }

        const normalizedSearch = searchText.trim().toLowerCase();
        let filteredOrders = [...orders];

        if (normalizedSearch) {
            filteredOrders = orders.filter((order) => {
                const searchableText = `${order.customer} ${order.product} ${order.city} ${order.status}`.toLowerCase();
                return searchableText.includes(normalizedSearch);
            });
        }

        orderCount.textContent = `${filteredOrders.length} ${filteredOrders.length === 1 ? 'order' : 'orders'}`;
        ordersTableBody.innerHTML = '';

        if (filteredOrders.length === 0) {
            ordersTableBody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align:center; padding:30px; color:#999;">
                        koi order nahi mila
                    </td>
                </tr>
            `;
            return;
        }

        filteredOrders.forEach((order) => {
            const total = Number(order.quantity || 0) * Number(order.price || 0);
            const row = `
                <tr>
                    <td>${order.id}</td>
                    <td>${order.customer}</td>
                    <td>${order.product}</td>
                    <td>${order.quantity}</td>
                    <td>Rs. ${total.toLocaleString()}</td>
                    <td>${order.city}</td>
                    <td><span class="status-badge status-${order.status}">${order.status}</span></td>
                    <td><button type="button" class="btn-danger" onclick="deleteOrder(${order.id})">Delete</button></td>
                </tr>
            `;
            ordersTableBody.insertAdjacentHTML('beforeend', row);
        });
    }

    window.deleteOrder = (orderId) => {
        const index = orders.findIndex((order) => order.id === Number(orderId));
        if (index !== -1) {
            orders.splice(index, 1);
            renderOrders();
        }
    };

    if (searchInput) {
        searchInput.addEventListener('input', (event) => {
            renderOrders(event.target.value);
        })
    }

    renderOrders();
});
