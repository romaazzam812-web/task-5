const Products = [

    {
        title: "Samsung Galaxy S24 Ultra",
        description: "6.8-inch AMOLED display, Snapdragon 8 Gen 3, 200MP camera.",
        image: "./galaxy-s24-ultra.jpg",
        old_price: 1499,
        price_after_sale: 1299,
    },
    {

        title: "Apple iPhone 15 Pro Max",
        description: "A17 Pro chip, titanium design, 48MP camera, long battery life.",
        image: "./iphone-15-pro-max..jpg",
        old_price: 1599,
        price_after_sale: 1499,

    },
    {

        title: "MacBook Air M3",
        description: "13-inch Retina display, M3 chip, 8GB RAM, 256GB SSD.",
        image: "./macbook.jpg",
        old_price: 1399,
        price_after_sale: 1249,

    },
    {

        title: "Lenovo Legion 7",
        description: "AMD Ryzen 9, RTX 4070, 16GB RAM, 1TB SSD, 16-inch QHD display.",
        image: "./lenovo-legion-7.jpg",
        old_price: 2199,
        price_after_sale: 1999,

    },
    {

        title: "Anker PowerCore 20000mAh Power Bank",
        description: "High-capacity portable charger with fast charging.",
        image: "./anker-powercore-20000.jpg",
        old_price: 69,
        price_after_sale: 49,

    },
    {

        title: "Sony WH-1000XM5 Headphones",
        description: "Industry-leading noise-canceling wireless headphones.",
        image: "./sony-wh-1000xm5.jpg",
        old_price: 399,
        price_after_sale: 349,

    },
    {

        title: "Logitech MX Master 3S Mouse",
        description: "Ergonomic wireless mouse with precision tracking and fast scrolling.",
        image: "./mX2300B.jpg",
        old_price: 119,
        price_after_sale: 99,

    },
    {

        title: "Apple AirPods Pro (2nd Gen)",
        description: "Active noise cancellation, personalized spatial audio, USB-C case.",
        image: "./apple-airpods-pro-2.jpg",
        old_price: 299,
        price_after_sale: 269,

    },


]

const Productsinvoice = document.querySelector(".Products")


function displayProducts(items) {

    Productsinvoice.innerHTML = "";


    items.forEach(function (Product) {

        Productsinvoice.innerHTML += ` <div class="Product">
                <img src=${Product.image} />
                <h3>${Product.title}</h3>
                <p>${Product.description} </p>

                <div class="price">
                    <span class="New-price">${Product.price_after_sale}</span>
                    <span class="Old-price">${Product.old_price}</span>
                </div>
                <div class="provide">
                    <button class="cart-provide">
                        <img src="Bag_alt.svg" alt="bag" />
                        Add to cart
                    </button>
                    <button class="fav-provide">
                        <img src="Favorite.svg" alt="pump">
                    </button>
                </div>
            </div>`;
    });


}


function searchProduct() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();



    const filteredProducts = Products.filter((Product) => {
        return Product.title.toLowerCase().includes(searchValue)
    });

    displayProducts(filteredProducts)
}

function FilterByPrice() {

    const min = Number(document.getElementById("minprice").value);
    const max = Number(document.getElementById("maxprice").value);

    const filteredProducts = Products.filter((Product) => {
        return Product.price_after_sale >= min && Product.price_after_sale <= max;
    });

     displayProducts(filteredProducts)

}


displayProducts(Products);