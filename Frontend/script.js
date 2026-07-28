document.addEventListener('DOMContentLoaded', () => {
    const messageBox = document.getElementById('message-box');
    const cards = Array.from(document.getElementsByClassName('card'));
    const greetBtn = document.getElementById('greet-btn');
    const greetOutput = document.getElementById('greet-output');
    const greetInput = document.querySelector('.demo-section input[type="text"]');

    if (messageBox) {
        messageBox.innerHTML = '<strong>Welcome!</strong> Seller Manager';
        Object.assign(messageBox.style, {
            color: 'green',
            fontSize: '20px'
        });
        messageBox.classList.add('highlight');
        setTimeout(() => messageBox.classList.remove('highlight'), 800);
    }

    if (cards.length > 0) {
        cards.forEach((card, index) => {
            card.dataset.index = index;
            card.addEventListener('click', () => {
                console.log(`Card ${index} clicked`);
            });
        });
    }

    if (greetBtn && greetInput && greetOutput) {
        greetBtn.addEventListener('click', () => {
            const nameValue = greetInput.value.trim();

            if (nameValue === '') {
                greetOutput.textContent = 'Pehle naam likho';
                greetOutput.style.color = 'red';
                return;
            }

            greetOutput.textContent = `Khush Amded, ${nameValue}!`;
            greetOutput.style.color = 'green';
        });
    }

    const orderForm = document.querySelector('form');

    if (orderForm) {
        let formOutput = document.getElementById('form-output');

        if (!formOutput) {
            formOutput = document.createElement('div');
            formOutput.id = 'form-output';
            formOutput.style.marginTop = '12px';
            orderForm.appendChild(formOutput);
        }

        const showMessage = (message, isError = false) => {
            formOutput.textContent = message;
            formOutput.style.color = isError ? 'red' : 'green';
            formOutput.style.backgroundColor = isError ? '#ffe0e0' : '#e0ffe0';
            formOutput.style.padding = '10px';
            formOutput.style.borderRadius = '5px';
        };

        orderForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const customerName = orderForm.querySelector('input[name="customer-name"]')?.value.trim() || '';
            const phone = orderForm.querySelector('input[name="customer-phone"]')?.value.trim() || '';
            const product = orderForm.querySelector('select[name="product"]')?.value || '';
            const quantity = Number(orderForm.querySelector('input[name="quantity"]')?.value || 0);
            const price = Number(orderForm.querySelector('input[name="price"]')?.value || 0);

            if (customerName === '') {
                showMessage('Customer ka naam zaroori hai!', true);
                return;
            }

            if (phone === '') {
                showMessage('Phone number zaroori hai!', true);
                return;
            }

            if (product === '') {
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
            showMessage(`Order confirm! ${customerName} ka total: Rs. ${total}`);
        });
    }
});