
let orderButtons = document.querySelectorAll(".order-btn");

let count = 0;

let counter = document.getElementById("count");

let toast = document.getElementById("toast");

for (let i = 0; i < orderButtons.length; i++) {

    orderButtons[i].addEventListener("click", function () {

        count++;

        counter.innerHTML = count;

        let product = orderButtons[i].parentElement;

        let name = product.querySelector("h3").innerHTML;

        toast.innerHTML = name + " has been added to your cart successfully ❤️";

        toast.style.display = "block";

    });

}
