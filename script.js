let cart = [];

// Add item to cart with name + price
function addToCart(name, price) {
    let item = cart.find(product => product.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    updateCart();
    showCartBox();
}

// Update the cart list
function updateCart() {
    const cartList = document.getElementById("cartList");
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        let li = document.createElement("li");
        li.innerHTML = `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>₹${item.price}</span>

                <div class="qty-box">
                    <button onclick="decreaseQty(${index})">-</button>
                    <span>${item.qty}</span>
                    <button onclick="increaseQty(${index})">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
        cartList.appendChild(li);
    });

    document.getElementById("totalAmount").innerText = total;
}

// Increase quantity
function increaseQty(index) {
    cart[index].qty++;
    updateCart();
}

// Decrease quantity
function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}

// Remove item from cart
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Place order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("🎉 Order Placed Successfully!");
    cart = [];
    updateCart();
}

// Cancel order
function cancelOrder() {
    if (cart.length === 0) {
        alert("No order to cancel!");
        return;
    }
    cart = [];
    updateCart();
    alert("❌ Order Cancelled");
}

// Show cart popup
function showCartBox() {
    document.getElementById("cartBox").style.display = "block";
}

// Toggle cart box with button
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("cartBtn").addEventListener("click", () => {
        const box = document.getElementById("cartBox");
        box.style.display = box.style.display === "block" ? "none" : "block";
    });
});
