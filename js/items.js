// Create a media query
const mediaQuery = window.matchMedia("(max-width: 796px)");
const mediaQuery1 = window.matchMedia("(max-width: 1024px)");
var itemsPerPage = null;
// Function to run when the media query is matched
function handleMediaQueryChange(e, e1) {
    if (e.matches) {
        itemsPerPage = 1;
    } else if(e1.matches) {
        itemsPerPage = 2;
    } else {
        itemsPerPage = 3;
    }
    console.log(itemsPerPage);
}

console.log(itemsPerPage);
// Initial check for the media query
handleMediaQueryChange(mediaQuery, mediaQuery1);

// Listen for changes in the media query state
mediaQuery.addEventListener("change", handleMediaQueryChange);

const category_sec = document.querySelector('.categories');
let currentStartIndex = 0;

const categories = [
    { name: 'Karahi', Image: 'Karahi'},
    { name: 'BBQ', Image: 'Nihari'},
    { name: 'Vegeterian', Image: 'Vegeterian'},
    { name: 'Rice', Image: 'Biryani'},
    { name: 'Drinks', Image: 'Drinks'},
];

function createCategories(category) {
    return `
        <div class="category-item">
            <a href="#${category.name}-sec">
                <img src="/pathway/uploads/images/${category.Image}.png" alt="${category.name}">
                <p>${category.name}</p>
            </a>
        </div>`;
}

categories.forEach((category, idx) => {
    category_sec.innerHTML += createCategories(category);
});

function createItemCard(item) {
    return `
        <div class="item-container">
            <div class="item-image">
                <img src="/pathway/uploads/images/${item.Image}.webp" alt="${item.name}">
            </div>
            <div class="item-details">
                <div class="item-name">
                    <div class="discount">
                        <span>Save <b>${item.discount}</b></span>
                    </div>
                    <h3 id="item-name">${item.name}</h3>
                </div>
                <div class="item-price">
                    <p id="price">Rs ${item.price} <span>Rs ${item.originalPrice}</span></p>
                    <button class='addToCart'
                            onclick="addToCart('${item.name}', '${item.price}', '${item.Image}')">
                        <img src="/pathway/uploads/images/plus.png"></img>
                    </button>
                </div>
            </div>
        </div>`;
}

function render(Category, detailCategories) {
    let category = document.querySelector(`#${Category}`);
    let prev = document.getElementById(`${Category}prev`);
    let next = document.getElementById(`${Category}next`);

    function renderItems() {
        category.innerHTML = '';
        let slicedItems = detailCategories[Category].slice(currentStartIndex, currentStartIndex + itemsPerPage);
        slicedItems.forEach(item => {
            category.innerHTML += createItemCard(item);
        });
    }
    
    prev.addEventListener('click', () => {
        if (currentStartIndex > 0) {
            currentStartIndex -= 1;
            renderItems();
        }
    });
    
    next.addEventListener('click', () => {
        if (currentStartIndex + itemsPerPage < detailCategories[Category].length) {
            currentStartIndex += 1;
            renderItems();
        }
    });
    
    renderItems();
}

const CategoryItems = ['Karahi', 'BBQ', 'Vegeterian', 'Rice', 'Drinks'];
const detailCategories = {
    Karahi: [
        { name: 'achari-mutton', Image: '/Karahi/achari-mutton', price: 999, originalPrice:  1500, discount: '33%' },
        { name: 'Beef Handi', Image: '/Karahi/beef-handi', price:  520, originalPrice:  820, discount: '34%' },
        { name: 'Chicken Karahi', Image: '/Karahi/chicken-karahi', price:  1849, originalPrice:  2790, discount: '42%' },
        { name: 'Chicken Tandoori', Image: '/Karahi/chicken-tandoori', price:  350, originalPrice:  430, discount: '23%' },
        { name: 'Special Tea', Image: '', price:  120, originalPrice:  250, discount: '50%' },
        { name: 'Chicken Manchurian', Image: '', price:  1020, originalPrice:  1250, discount: '30%' },
        { name: 'Chicken Noodle Soup', Image: '', price:  220, originalPrice:  350, discount: '30%' },
        { name: 'Loaded Fries', Image: '', price:  220, originalPrice:  350, discount: '30%' }
    ],
    BBQ: [
        { name: 'Broast', Image: '/BBQ/broast', price: 999, originalPrice:  1500, discount: '33%' },
        { name: 'Kabab', Image: '/BBQ/kabab', price:  520, originalPrice:  820, discount: '34%' },
        { name: 'Roasted Chicken', Image: '/BBQ/chicken-roast', price:  1849, originalPrice:  2790, discount: '42%' },
        { name: 'Casual Salad', Image: '', price:  350, originalPrice:  430, discount: '23%' },
        { name: 'Special Tea', Image: '', price:  120, originalPrice:  250, discount: '50%' },
        { name: 'Chicken Manchurian', Image: '', price:  1020, originalPrice:  1250, discount: '30%' },
        { name: 'Chicken Noodle Soup', Image: '', price:  220, originalPrice:  350, discount: '30%' },
        { name: 'Loaded Fries', Image: '', price:  220, originalPrice:  350, discount: '30%' }
    ],
    Vegeterian: [
        { name: 'Makki Roti with Saag', Image: '/Vegeterian/makki-roti-saag', price: 999, originalPrice:  1500, discount: '33%' },
        { name: 'Anda Channay', Image: '/Vegeterian/AndaChannay', price: 999, originalPrice:  1500, discount: '33%' },
        { name: 'Palak Paneer', Image: '/Vegeterian/palak', price:  520, originalPrice:  820, discount: '34%' },
        { name: 'Saag', Image: '/Vegeterian/saag', price:  1849, originalPrice:  2790, discount: '42%' }
    ],
    Rice: [
        { name: 'Biryani', Image: '/Rice/biryani', price: 999, originalPrice:  1500, discount: '33%' },
        { name: 'Chicken Rice', Image: '/Rice/chicken-rice', price:  520, originalPrice:  820, discount: '34%' },
        { name: 'Fish Rice', Image: '/Rice/fish-rice', price:  1849, originalPrice:  2790, discount: '42%' },
        { name: 'Biryani', Image: '/Rice/biryani', price:  350, originalPrice:  430, discount: '23%' },
        { name: 'Biryani', Image: '/Rice/biryani', price:  120, originalPrice:  250, discount: '50%' },
        { name: 'Biryani', Image: '/Rice/biryani', price:  1020, originalPrice:  1250, discount: '30%' },
        { name: 'Biryani', Image: '/Rice/biryani', price:  220, originalPrice:  350, discount: '30%' },
        { name: 'Biryani', Image: '/Rice/biryani', price:  220, originalPrice:  350, discount: '30%' }
    ],
    Drinks: [
        { name: 'Special Tea', Image: '/Drinks/tea', price:  120, originalPrice:  250, discount: '50%' },
        { name: 'Cava', Image: '/Drinks/cava', price: 999, originalPrice:  1500, discount: '33%' },
        { name: 'Coke', Image: '/Drinks/coke', price:  520, originalPrice:  820, discount: '34%' },
        { name: 'Mint Margarita', Image: '/Drinks/mint-margarita', price:  1849, originalPrice:  2790, discount: '42%' },
        { name: 'Sprite', Image: '/Drinks/sprite', price:  350, originalPrice:  430, discount: '23%' }
    ]
};

CategoryItems.forEach((Category) => {
    render(Category, detailCategories);
});
