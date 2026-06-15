    <div class="cart">
        <div class="container">
            <h1>Your Shopping Cart</h1>
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                </tr>
                </thead>
                <tbody id="cart-items">
                    <!-- Items will be dynamically generated here -->
                </tbody>
            </table>
            <div class="total-container">
                <h2>Total: $<span id="cart-total">0.00</span></h2>
            </div>
        </div>
        <div class="addToCart">
            <button class="order-btn" onclick="placeOrder()">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/512px-WhatsApp.svg.png"
                alt="WhatsApp Logo">
                Order On WhatsApp
            </button>
        </div>
    </div>