
document.addEventListener('DOMContentLoaded', function() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    
    updateCartCount();
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
    
    if (document.querySelector('.cart-items')) {
        displayCartItems();
    }
});

function addToCart(event) {
    const button = event.target;
    const product = {
        name: button.getAttribute('data-name'),
        price: parseFloat(button.getAttribute('data-price'))
    };
    
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const countElements = document.querySelectorAll('.cart-count');
    
    countElements.forEach(element => {
        element.textContent = cart.length;
    });
}

function displayCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const cartItemsElement = document.querySelector('.cart-items');
    const totalItemsElement = document.querySelector('.total-items');
    const totalPriceElement = document.querySelector('.total-price');
    
    cartItemsElement.innerHTML = '';
    
    let totalPrice = 0;
    
    cart.forEach((item, index) => {
        totalPrice += item.price;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <button class="remove-item" data-index="${index}">Remove</button>
        `;
        cartItemsElement.appendChild(itemElement);
    });

    totalItemsElement.textContent = cart.length;
    totalPriceElement.textContent = totalPrice.toFixed(2);
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', removeFromCart);
    });
}

function removeFromCart(event) {
    const index = parseInt(event.target.getAttribute('data-index'));
    let cart = JSON.parse(localStorage.getItem('cart'));
    
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    displayCartItems();
    updateCartCount();
}