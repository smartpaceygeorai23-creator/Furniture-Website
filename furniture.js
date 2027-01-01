
let products = [
    {
        name: "Luxury Sofa",
        price: 15000,
        image: "/sofa.png"
    },
    {
        name: "Wooden Chair",
        price: 3500,
        image: "https://images.openai.com/static-rsc-4/5dVefxVmwf2ZqKPaB-qDjEZLXsV2lwtrLzBFEQZ09ERG_Dc0evaqiKhN3irdpUXADbtEkLYi1AntNmNEqeu7FFngZg2Bm5S-36JCVB2go3uavb9UI8iL7bg7bRBvsit5B0Eu86suSHWpWRPorcFQHdA_eYUUo6MVbUU3-QnInnIfX6YI5GASiiBserNkhRHC?purpose=fullsize"
    },
    {
        name: "Dining Table",
        price: 12000,
        image: "/diningtable.png"
    },
    {
        name: "Modern Bed",
        price: 20000,
        image: "https://images.openai.com/static-rsc-4/d2LOOOLTuL1lv0XqxBvlSUpQvSGagG-gsA2pkg0ve0ts3FiGleKLvB4Z2syQZG8MGDQASrTYlXoXkzHScXqcTe_fl-gKc64q7RQ4m5jYTZfEHj2aqR40sWmYzivs-b0Vq0Anellgs_Ce0JNOCqm_9UaaPI9ds7SiefIsPe53wKm_BeifsVUezFkiup2Il7gF?purpose=fullsize"
    },
    {
        name: "Office Chair",
        price: 4500,
        image: "/chair.png"
    },
    {
        name: "Wooden Table",
        price: 7000,
        image: "https://images.openai.com/static-rsc-4/lQ23B77xWxtxL4J7rBqX-_k46Bs44UIFNf6dTxEU7cAliTgjj5ahtlDpr-kf9m62X6ScVw2A7jlou0Q3DZGdv2RIT7eskffWXbrs9xTtcarRHRpfU0NDPgs4VX-q4ku_i0CG9xmsAkkek__65zyddRJybEUFgjbHEZBqeNPJuidqITBznftk2hY48qCrDLed?purpose=fullsize"
    },
    {
        name: "Kitchen Cabinet",
        price: 25000,
        image: "/kitcen.png"
    },
    {
        name: "Book Shelf",
        price: 15000,
        image: "/bookself.png"
    },
    {
        name: "Wardrobe",
        price: 10000,
        image:"/wordrobe.png"
    }
];


// Cart and Likes

let cart = [];

let likes = JSON.parse(localStorage.getItem("furnitureLikes")) || {};


// Display Products

function displayProducts(data) {

    $("#product-list").html("");

    data.forEach((p) => {

        let index = products.indexOf(p);

        $("#product-list").append(`
            <div class="col-md-4 col-sm-6">

                <div class="product-card p-2">

                    <img src="${p.image}" alt="${p.name}">

                    <div class="p-3">

                        <h5>${p.name}</h5>  

                        <h6>₹${p.price}</h6>

                        <button class="like-btn ${likes[index] ? 'liked' : ''}"
                            onclick="likeProduct(${index})">

                            ${likes[index] ? '❤️' : '🤍'}

                            <span class="like-count">
                                ${likes[index] ? 1 : 0}
                            </span>

                        </button>

                        <button class="btn btn-warning w-100 mt-2"
                            onclick="addCart(${index})">

                            Add To Cart

                        </button>

                    </div>

                </div>

            </div>
        `);

    });

}

displayProducts(products);


// Search Products

$("#search").on("input", function() {

    let value = $(this).val().toLowerCase();

    displayProducts(
        products.filter(p =>
            p.name.toLowerCase().includes(value)
        )
    );

});


// Like Product

function likeProduct(index) {

    likes[index] = !likes[index];

    localStorage.setItem(
        "furnitureLikes",
        JSON.stringify(likes)
    );

    let value = $("#search").val().toLowerCase();

    displayProducts(
        products.filter(p =>
            p.name.toLowerCase().includes(value)
        )
    );

}


// Add To Cart

function addCart(index) {

    cart.push(products[index]);

    $("#count").text(cart.length);

    alert("Product added to cart!");

}


// Show Cart

function showCart() {

    let total = 0;

    $("#cart-items").html("");

    cart.forEach((p, i) => {

        total += p.price;

        $("#cart-items").append(`
            <p>
                ${p.name} - ₹${p.price}

                <button class="btn btn-sm btn-danger"
                    onclick="removeCart(${i})">
                    Remove
                </button>
            </p>
        `);

    });

    $("#total").text(total);

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("cartModal")
    ).show();

}


// Remove Cart Item

function removeCart(index) {

    cart.splice(index, 1);

    $("#count").text(cart.length);

    showCart();

}


// Login

function showLogin() {

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("loginModal")
    ).show();

}


function login() {

    let name = $("#username").val();

    if(name.trim() === "") {

        alert("Please enter your name!");

    } else {

        alert("Welcome " + name + "!");

        bootstrap.Modal.getOrCreateInstance(
            document.getElementById("loginModal")
        ).hide();

    }

}


// Place Order

function orderNow() {

    if(cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert("Your order has been placed successfully!");

    cart = [];

    $("#count").text(0);
    $("#cart-items").html("");
    $("#total").text(0);

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("cartModal")
    ).hide();

}


// Contact Form

function sendMessage() {

    let name = $("#contactName").val();
    let email = $("#contactEmail").val();
    let message = $("#contactMessage").val();

    if(
        name.trim() === "" ||
        email.trim() === "" ||
        message.trim() === ""
    ) {

        alert("Please fill all fields!");

    } else {

        alert(
            "Thank you " + name +
            "! Your message has been submitted successfully."
        );

        $("#contactName").val("");
        $("#contactEmail").val("");
        $("#contactMessage").val("");

    }

}
