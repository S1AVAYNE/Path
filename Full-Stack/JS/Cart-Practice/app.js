// 1. Catalog
const catalog = document.querySelector("#catalog")
const cart = document.querySelector("#cart")

const products = [
    {
        id: 1,
        name: "Product 1",
        price: 250
    },
    {
        id: 2,
        name: "Product 2",
        price: 500
    },
    {
        id: 3,
        name: "Product 3",
        price: 750
    }
]

products.forEach(product => {
    catalog.innerHTML += `<div>
        <h2>${product.name}</h2>
        <p>${product.price}</p>
        <button class="product_add_2_cart_btn" data-pid="${product.id}">Add to cart</button>
    </div>`
})

// 2. Add product to cart
let cartProducts = []
const add2CartBtns = document.querySelectorAll(".product_add_2_cart_btn")

add2CartBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const pId = btn.getAttribute("data-pid")

        const existingProduct = cartProducts.find(p => p.id == pId)

        if (existingProduct) {
            cartProducts = cartProducts.map(p => {
                if (p.id === existingProduct.id) {
                    return {...p, qnty: p.qnty + 1}
                } else {
                    return p
                }
            })
        } else {
            cartProducts.push({
                ...products.find(p => p.id == pId),
                qnty: 1
            })
        }
        
        showCartProducts()
    })
})

function showCartProducts() {
    cart.innerHTML = ""
    cartProducts.forEach(p => {
        cart.innerHTML += `<div>
            <h2>${p.name}</h2>
            <p>${p.price}</p>
            <p>Quantity: ${p.qnty}</p>
            <button class="product_remove_cart_btn" data-pid="${p.id}">Remove from cart</button>
        </div>`
    })
    const cartProductRemoveBtns = document.querySelectorAll(".product_remove_cart_btn")
    cartProductRemoveBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const pId = btn.getAttribute("data-pid")
            cartProducts = cartProducts.filter(p => p.id != pId)
            showCartProducts()
        })
    })
    saveInCookies()
}

// 3. Save products in cookies
function saveInCookies() {
    const date = new Date()
    date.setMonth(date.getMonth() + 3)
    document.cookie = `cart_products=${JSON.stringify(cartProducts)};expires=${date.toUTCString()}`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(nameEQ) === 0) {
            return c.substring(nameEQ.length, c.length);
        }
    }
    
    return null;
}

cartProducts = JSON.parse(getCookie("cart_products") || "[]")
showCartProducts()