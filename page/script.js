const button = document.querySelectorAll(".addBtn");
button.forEach(function(button){
    button.addEventListener("click", function(){

        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        
        addToCart(price, name);
    });
});

let cart = [];
let total = 0;

function addToCart(price, name) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();
}

function updateCart() {
    const cartList = document.getElementById("cartItems");
    cartList.innerHTML ="";

    total = 0;

    cart.forEach(function(item, index){
        total += item.price;
        const li = document.createElement("li");
        li.textContent = item.name + " - " + item.price + "€";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", function(){
            cart.splice(index, 1);
            updateCart();
        });

        li.appendChild(deleteBtn);
        cartList.appendChild(li);

    });

    document.getElementById("total").textContent = total;

}