const deals = [
    {
        title: "Deal 1",
        name: "Biryani + Raita + Salad + Drink",
        price: "Rs. 400",
        image: "biryani.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 2",
        name: "Chicken Karahi (Half) + 4 Naans + Salad",
        price: "Rs. 850",
        image: "karahi.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 3",
        name: "Haleem + Tandoori Naan + Gulab Jamun (Family Deal)",
        price: "Rs. 350",
        image: "haleem.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 4",
        name: "Paya + Makki Roti + Lassi (Family Deal)",
        price: "Rs. 450",
        image: "paya.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 5",
        name: "Beef Nihari + Naan + Salad (Family Deal)",
        price: "Rs. 400",
        image: "nihari.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 6",
        name: "Chapli Kebab + Raita + Tandoori Roti",
        price: "Rs. 350",
        image: "kabab.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 7",
        name: "Qorma (Half) + 3 Naans + Salad",
        price: "Rs. 500",
        image: "qorma.jpeg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 8",
        name: "Saag + Makki Roti + Desi Butter",
        price: "Rs. 300",
        image: "saag.jpeg",
        discount: "30%",
        originalPrice: "2000"
    }
];

const regularDeals = document.querySelector('#reg');

deals.forEach(deal => {
    const cardHTML = `
        <div class="item-container">
            <div class="item-image">
                <img src="/pathway/uploads/images/${deal.image}" alt="${deal.name}">
            </div>
            <div class="item-details">
                <div class="item-name">
                    <div class="discount">
                        <span>Save <b>${deal.discount}</b></span>
                    </div>
                    <h3 id="item-name">${deal.name}</h3>
                </div>
                <div class="item-price">
                    <p id="price">${deal.price} <span>${deal.originalPrice}</span></p>
                    <button class='addToCart'
                            onclick="addToCart('${deal.name}', '${deal.price}', '${deal.Image}')">
                        <img src="/pathway/uploads/images/plus.png"></img>
                    </button>
                </div>
            </div>
        </div>`;

    regularDeals.innerHTML += cardHTML;
});

const dealsForRamzan = [
    {
        title: "Deal 1",
        name: "Fruit Chat + Samosa + Lassi",
        price: "Rs. 500",
        image: "chat.jpg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 2",
        name: "Biryani + Pepsi + Roll + Salad",
        price: "Rs. 650",
        image: "biryani-pepsi.jpg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 3",
        name: "Biryani + Qorma + Naan + 1.5 ltr Pepsi (Family Deal)",
        price: "Rs. 1200",
        image: "g4j7-listing.jpg",
        discount: "30%",
        originalPrice: "2000"
    },
    {
        title: "Deal 4",
        name: "Biryani + Sekh kebab + Raita + Pepsi (Family Deal)",
        price: "Rs. 1100",
        image: "biryani-with-kebab.jpg",
        discount: "30%",
        originalPrice: "2000"
    }
];

// Select the parent element
let ramadanDeals = document.querySelector('#ram');

// Loop through each deal and create the card HTML dynamically
dealsForRamzan.forEach(deal => {
    const cardHTML = `
        <div class="item-container">
            <div class="item-image">
                <img src="/pathway/uploads/images/${deal.image}" alt="${deal.name}">
            </div>
            <div class="item-details">
                <div class="item-name">
                    <div class="discount">
                        <span>Save <b>${deal.discount}</b></span>
                    </div>
                    <h3 id="item-name">${deal.name}</h3>
                </div>
                <div class="item-price">
                    <p id="price">${deal.price} <span>${deal.originalPrice}</span></p>
                    <button class='addToCart'
                            onclick="addToCart('${deal.name}', '${deal.price}', '${deal.Image}')">
                        <img src="/pathway/uploads/images/plus.png"></img>
                    </button>
                </div>
            </div>
        </div>`;
    ramadanDeals.innerHTML += cardHTML; // Append the generated card to the parent container
});