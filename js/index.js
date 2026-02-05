// =======================1
const products = [
    {
        name: "Samsung Galaxy A17",
        img: "https://images.uzum.uz/d398m234eu2sajck6aa0/original.jpg",
        price: "2 071 920 so'm",
        oldPrice: "2 136 000 so'm",
        month: "151 300 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy A26 5G",
        img: "https://images.uzum.uz/d30urqfiub35i07ki2og/original.jpg",
        price: "2 938 130 so'm",
        oldPrice: "3 029 000 so'm",
        month: "214 554 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy A56 5G",
        img: "https://images.uzum.uz/d5s678r4eu2jdglgp0og/original.jpg",
        price: "4 267 030 so'm",
        oldPrice: "4 399 000 so'm",
        month: "311 595 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy A36 5G",
        img: "https://images.uzum.uz/d316mmb4eu2up0atq600/original.jpg",
        price: "3 729 650 so'm",
        oldPrice: "3 845 000 so'm",
        month: "272 354 so'm/oyiga"
    }
];

const container = document.getElementById("product-list");

products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = product.img;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = product.price;

    const oldPrice = document.createElement("p");
    oldPrice.className = "old-price";
    oldPrice.textContent = product.oldPrice;

    const month = document.createElement("span");
    month.className = "month";
    month.textContent = product.month;

    const btn = document.createElement("button");
    btn.textContent = "Savatga";

    card.append(img, title, price, oldPrice, month, btn);
    container.appendChild(card);
});




// =======================2

const two__page = [
    {
        name: "Samsung Galaxy m36 5g",
        img: "https://images.uzum.uz/d5ibsnjs2tab83sbde70/original.jpg",
        price: "2 559 830 so'm",
        oldPrice: "2 639 000 so'm",
        month: "186 920 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy A35 5G",
        img: "https://images.uzum.uz/cqgfcgkqvsse8let2q00/original.jpg",
        price: "3 782 030 so'm",
        oldPrice: "8 800 000 so'm",
        month: "3 899 000 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy a 07",
        img: "https://images.uzum.uz/d40vchdsp2tj49o7g200/original.jpg",
        price: "1 715 930 so'm",
        oldPrice: "4 399 000 so'm",
        month: "2 654 000 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy a 06",
        img: "https://images.uzum.uz/d3vn8kdsp2tj49o74780/original.jpg",
        price: "1 318 230 so'm",
        oldPrice: "3 000 000 so'm",
        month: "96 262  so'm/oyiga"
    }
];



const containeer = document.getElementById("two");

two__page.forEach(product => {
    const card = document.createElement("div");
    card.className = "product__card";

    const img = document.createElement("img");
    img.className = "product__image";
    img.src = product.img;
    img.alt = product.name;

    const title = document.createElement("h3");
    title.className = "product__title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product__price";
    price.textContent = product.price;

    const oldPrice = document.createElement("p");
    oldPrice.className = "product__old-price";
    oldPrice.textContent = product.oldPrice;

    const month = document.createElement("span");
    month.className = "product__month";
    month.textContent = product.month;

    const btn = document.createElement("button");
    btn.className = "product__btn";
    btn.textContent = "Savatga";

    card.append(img, title, price, oldPrice, month, btn);
    container.appendChild(card);
});







// =======================3


const three__page = [
    {
        name: "Samsung Galaxy s25 Fe",
        img: "https://images.uzum.uz/d4euc7mj76ooegrlu520/original.jpg",
        price: "8 293 500so'm",
        oldPrice: "8 550 000 so'm",
        month: "605 625 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy s25 ultra",
        img: "https://images.uzum.uz/cufpaas5j42bjc4bv97g/original.jpg",
        price: " 13 385 030 so'm",
        oldPrice: " 28 000 000so'm",
        month: "977 429  so'm/oyiga"
    },
    {
        name: "Samsung Galaxy s24 ultra",
        img: "https://images.uzum.uz/csue3d3vgbkpg1nn8cr0/original.jpg",
        price: " 12 405 330 so'm",
        oldPrice: "18 000 000 so'm",
        month: "1 492 050 so'm/oyiga"
    },
    {
        name: "Samsung Galaxy s24 Fe",
        img: "https://images.uzum.uz/cti3l3kopsf31vcqu96g/original.jpg",
        price: "6 323 430 so'm",
        oldPrice: "10 000 000 so'm",
        month: "461 762  so'm/oyiga"
    }
];


const containerr = document.getElementById("three");

three__page.forEach(product => {
    const card = document.createElement("div");
    card.className = "product__card";

    const img = document.createElement("img");
    img.className = "product__image";
    img.src = product.img;
    img.alt = product.name;

    const title = document.createElement("h3");
    title.className = "product__title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product__price";
    price.textContent = product.price;

    const oldPrice = document.createElement("p");
    oldPrice.className = "product__old-price";
    oldPrice.textContent = product.oldPrice;

    const month = document.createElement("span");
    month.className = "product__month";
    month.textContent = product.month;

    const btn = document.createElement("button");
    btn.className = "product__btn";
    btn.textContent = "Savatga";

    card.append(img, title, price, oldPrice, month, btn);

    container.appendChild(card);
});




// ===================== 4



const for__page = [
    {
        name: "Iphone 16pro max",
        img: "https://images.uzum.uz/cruk88k0u44g6joq5ls0/original.jpg",
        price: "14 889 500 so'm",
        oldPrice: "18 800 000 so'm",
        month: "18 800 000 so'm/oyiga"
    },
    {
        name: "Iphone 15pro max",
        img: "https://images.uzum.uz/d581gbjs2tab83s8oe00/original.jpg",
        price: " 15 519 030 so'm",
        oldPrice: "20 000 000 so'm",
        month: "20 000 000 so'm/oyiga"
    },
    {
        name: "Iphone 17pro max",
        img: "https://images.uzum.uz/d3d55v52lln30qq46600/original.jpg",
        price: "27 160 000  so'm",
        oldPrice: "28 000 000  so'm",
        month: "1 983 333 so'm/oyiga"
    },
    {
        name: "Iphone 14pro max",
        img: "https://images.uzum.uz/d099nc6f4hvqhbr4b7m0/original.jpg",
        price: "9 893 030 so'm",
        oldPrice: "10 199 000 so'm",
        month: "722 429 so'm/oyiga"
    }
];



const coontainer = document.getElementById("for");

for__page.forEach(product => {
    const card = document.createElement("div");
    card.className = "product__card";

    const img = document.createElement("img");
    img.className = "product__image";
    img.src = product.img;
    img.alt = product.name;

    const title = document.createElement("h3");
    title.className = "product__title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product__price";
    price.textContent = product.price;

    const oldPrice = document.createElement("p");
    oldPrice.className = "product__old-price";
    oldPrice.textContent = product.oldPrice;

    const month = document.createElement("span");
    month.className = "product__month";
    month.textContent = product.month;

    const btn = document.createElement("button");
    btn.className = "product__btn";
    btn.textContent = "Savatga";

    card.append(img, title, price, oldPrice, month, btn);

    container.appendChild(card);
});




// ===================== 5


const five__page = [
    {
        name: "Xiaomi note 15   ",
        img: "https://images.uzum.uz/d5k8q03tqdhu87js85cg/original.jpg",
        price: "2 356 130 so'm",
        oldPrice: "10 000 000 so'm",
        month: "172 054 so'm/oyiga"
    },
    {
        name: "Xiaomi 15c",
        img: "https://images.uzum.uz/d5o8i3ej76og35gjigug/original.jpg",
        price: "1 578 190  so'm",
        oldPrice: "10 000 000 so'm",
        month: "115 245  so'm/oyiga"
    },
    {
        name: "Xiaomi 15T",
        img: "https://images.uzum.uz/d4a1b05sp2tr82i3uld0/original.jpg",
        price: "6 595 030  so'm",
        oldPrice: "12 000 000 so'm",
        month: "12 000 000 so'm/oyiga"
    },
    {
        name: "Xiaomi 15T 5G",
        img: "https://images.uzum.uz/d42dck5v2sjj05osgpmg/original.jpg",
        price: "6 256 500 so'm",
        oldPrice: "6 450 000  so'm",
        month: "456 875so'm/oyiga"
    }
];


const contaainer = document.getElementById("five");

five__page.forEach(product => {
    const card = document.createElement("div");
    card.className = "product__card";

    const img = document.createElement("img");
    img.className = "product__image";
    img.src = product.img;
    img.alt = product.name;

    
    const title = document.createElement("h3");
    title.className = "product__title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product__price";
    price.textContent = product.price;

    const oldPrice = document.createElement("p");
    oldPrice.className = "product__old-price";
    oldPrice.textContent = product.oldPrice;

    const month = document.createElement("span");
    month.className = "product__month";
    month.textContent = product.month;

    const btn = document.createElement("button");
    btn.className = "product__btn";
    btn.textContent = "Savatga";

    card.append(img, title, price, oldPrice, month, btn);

    container.appendChild(card);
});






// ===================== 6
const six__page = [
    {
        name: "Poco x7pro   ",
        img: "https://images.uzum.uz/cu8br25ht56ksubermd0/original.jpg",
        price: "4 364 030  so'm",
        oldPrice: "6 749 000  so'm",
        month: " 4 499 00  so'm/oyiga"
    },
    {
        name: "Poco c85",
        img: "https://images.uzum.uz/d3aguml2lln52upue8ug/original.jpg",
        price: "1 531 630  so'm",
        oldPrice: "2 369 000 so'm",
        month: "1 579 000   so'm/oyiga"
    },
    {
        name: "Poco x7 5g",
        img: "https://images.uzum.uz/d2cumo7iub33ceg8v130/original.jpg",
        price: "3 394 030  so'm",
        oldPrice: "5 249 000  so'm",
        month: "247 845  so'm/oyiga"
    },
    {
        name: "Poco f6 pro ",
        img: "https://images.uzum.uz/csmrh5b4nkdp9ake5njg/original.jpg",
        price: "6 790 000 so'm",
        oldPrice: "10 000 000 so'm",
        month: "495 833 so'm/oyiga"
    }
];


const contaiiner = document.getElementById("six");

six__page.forEach(product => {

    const card = document.createElement("div");
    card.className = "product__card";

    const img = document.createElement("img");
    img.className = "product__image";
    img.src = product.img;
    img.alt = product.name;

    const title = document.createElement("h3");
    title.className = "product__title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product__price";
    price.textContent = product.price;

    const oldPrice = document.createElement("p");
    oldPrice.className = "product__old-price";
    oldPrice.textContent = product.oldPrice;

    const month = document.createElement("span");
    month.className = "product__month";
    month.textContent = product.month;

    const btn = document.createElement("button");
    btn.className = "product__btn";
    btn.textContent = "Savatga";

    card.append(img, title, price, oldPrice, month, btn);
    container.appendChild(card);
});
