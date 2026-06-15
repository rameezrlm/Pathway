function addToCart(name, price, image) {
    console.log(image);
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log(JSON.stringify(cart), "IS HERE");
    alert("Item added to cart!");
}

const cartItems = JSON.parse(localStorage.getItem('cart'));

function renderCart() {
    const cartTable = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    cartTable.innerHTML = "";


    let total = 0;

    if (cartItems.length > 0) {
        cartItems.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            cartTable.innerHTML += `
            <tr>
                <td>
                    <div class="product-details">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <span class="product-name">${item.name}</span>
                        </div>
                    </div>
                </td>
                <td>$${parseInt(item.price)}</td>
                <td>
                    <div class="quantity-container">
                        <button onclick="updateQuantity(${index},-1)">−</button>
                        <input type="number" value="${item.quantity}" id="count" readonly>
                        <button onclick="updateQuantity(${index},1)">+</button>
                    </div>
                </td>
                <td class="total-price">$${itemTotal}</td>
                <td><span class="product-actions" onclick="removeItem(${index})">Remove</span></td>
            </tr>
        `;
        });
    }

    cartTotal.textContent = total.toFixed(2);
}


function placeOrder() {
    const phoneNumber = "923117757775";
    let orderMessage = "Hello! I'd like to place the following order:\n\n";

    cartItems.forEach(item => {
        orderMessage += `- ${item.name}: $${item.price} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}\n`;
    });

    orderMessage += `\nTotal: $${document.getElementById("cart-total").textContent}`;

    const encodedMessage = encodeURIComponent(orderMessage);
    const orderLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.location.href = orderLink;
}

function removeItem(indexToRemove) {
    let updatedCart = cartItems.filter((item, idx) => {
        return idx !== indexToRemove;
    })
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    location.reload();
}
function updateQuantity(index, identity) {
    const item = cartItems[index];
    if (identity === 1) {
        item.quantity += 1;
    } else if (identity === -1 && item.quantity > 1) {
        item.quantity -= 1;
    }

    localStorage.setItem('cart', JSON.stringify(cartItems));

    renderCart();
}

renderCart();