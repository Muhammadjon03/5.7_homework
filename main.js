const listEl = document.querySelector(".cards-list");
const BASE_URL = "https://jsonbek.uz/api/products?style=";

async function getdata(category = "comedy") {
    try {
        let response = await fetch(BASE_URL + category);
        if (!response.ok) {
            throw new Error("Xatolik bor: " + response.status);
        }
        
        let data = await response.json(); 
    
        updateUI(data)
        return data
    } catch (error) {
        return error.masage;
    }
}

getdata()

function updateUI(products) {
    products.forEach((product) => {
        const li = document.createElement("li");
        li.classList.add("cards-item");
        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.title;
        const title = document.createElement("h2");
        title.textContent = product.title;
        const desc = document.createElement("p");
        desc.textContent = product.description;

        li.append(img, title, desc);
        listEl.append(li)
    });
}
