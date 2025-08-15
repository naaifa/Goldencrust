document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { name: "Bread 1", img: "assets/img/product1.svg" },
        { name: "Bread 2", img: "assets/img/product2.svg" },
        { name: "Bread 3", img: "assets/img/product3.svg" },
        { name: "Bread 4", img: "assets/img/product4.svg" },
        { name: "Bread 5", img: "assets/img/product5.svg" }
    ];
    const slider = document.getElementById("slider");
    products.forEach(p => {
        let img = document.createElement("img");
        img.src = p.img;
        img.alt = p.name;
        slider.appendChild(img);
    });
    const productsContainer = document.getElementById("products");
    products.forEach(p => {
        let div = document.createElement("div");
        div.innerHTML = `<img src="${p.img}" alt="${p.name}"><p>${p.name}</p><button>Tambah ke Keranjang</button>`;
        productsContainer.appendChild(div);
    });
});
