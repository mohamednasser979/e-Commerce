let category_nav_list = document.querySelector(".category_nav_list");

function Open_Categ_List() {
    category_nav_list.classList.toggle('active');
}
var cart = document.querySelector('.cart');

function open_close_cart() {
    cart.classList.toggle("active")
}


fetch('products.json')
.then(Response => Response.json())
.then(data => {
    
    const addToCartButton = document.querySelectorAll('.btn_add_cart');
    
    addToCartButton.forEach(button => {
        button.addEventListener("click", (e) =>{
            const productId = e.target.getAttribute('data-id');
            const selectedProduct = data.find(product => product.id == productId);

            addToCart(selectedProduct);

            const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`)

            allMatchingButtons.forEach(btn => {
                btn.classList.add('active');
                btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> item in cart`
            });
        })
    })
    
})

function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    cart.push({... product , quantity: 1})
    localStorage.setItem('cart', JSON.stringify(cart));

    updateToCart();
    
}

function updateToCart() {

    const cartItemContainer = document.getElementById('cart_items');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    var total_price = 0;
    var total_count = 0;

    cartItemContainer.innerHTML = '';
    cart.forEach((item , index) => {
        
        let total_price_item = item.price * item.quantity;

        total_price += total_price_item;
        total_count += item.quantity;

        cartItemContainer.innerHTML += `
        
        <div class="item_cart">
                <img src="${item.img}" alt="">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price_cart">$${total_price_item}</p>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-index="${index}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="increase_quantity" data-index="${index}">+</button>
                    </div>
                </div>

                <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
            </div>

        `
    });

    const price_cart_total = document.querySelector('.price_cart_total'); 
    const count_item_cart = document.querySelector('.count_item_cart'); 
    const count_item_header = document.querySelector('.count_item_header'); 

    price_cart_total.innerHTML = `$ ${total_price}`;
    count_item_cart.innerHTML = total_count;
    count_item_header.innerHTML = total_count;

    const increaseButtons = document.querySelectorAll(".increase_quantity");
    const decreaseButtons = document.querySelectorAll(".decrease_quantity");

    increaseButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const itemIndex = e.target.getAttribute('data-index');
            increaseQuantity(itemIndex);
        })
    });

    decreaseButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const itemIndex = e.target.getAttribute('data-index');
            decreaseQuantity(itemIndex);
        })
    });
    
    const deleteItem = document.querySelectorAll(".delete_item");

    deleteItem.forEach(button => {
        button.addEventListener('click', (event) =>{
            const itemIndex = event.target.closest("button").getAttribute('data-index');
            removeFromCart(itemIndex);
        })
    })
}

function increaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateToCart();
}

function decreaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateToCart();
}

function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    const removeProduct = cart.splice(index , 1)[0];
    localStorage.setItem('cart', JSON.stringify(cart))

    updateToCart();
    updateButtonState(removeProduct.id);
}

function updateButtonState(productId) {
    const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`);
    
    allMatchingButtons.forEach(button => {
        button.classList.remove('active');
        button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`;
    });
    
}


updateToCart();