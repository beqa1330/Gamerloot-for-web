document.addEventListener("DOMContentLoaded", () => {
    // 1. კალათაში დამატების ლოგიკა (მუშაობს პროდუქტების გვერდზე)
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
    
    addToCartButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.closest(".product-card");
            
            // ინფორმაციის ამოღება ბარათიდან
            const product = {
                id: card.querySelector("h3").textContent.trim(), // სახელი გამოვიყენოთ ID-დ
                name: card.querySelector("h3").textContent.trim(),
                price: card.querySelector(".price").textContent.trim(),
                image: card.querySelector(".actual-prod-img").src
            };

            // კალათის წამოღება localStorage-დან ან ახლის შექმნა
            let cart = JSON.parse(localStorage.getItem("gamerLootCart")) || [];
            
            // შემოწმება, უკვე არის თუ არა ნივთი კალათაში
            const exists = cart.find(item => item.id === product.id);
            if (!exists) {
                cart.push(product);
                localStorage.setItem("gamerLootCart", JSON.stringify(cart));
                alert(`${product.name} დაემატა კალათაში! 🛒`);
            } else {
                alert("ეს ნივთი უკვე კალათაშია!");
            }
        });
    });

    // 2. კალათის გვერდის აშენება (მუშაობს მხოლოდ cart.html-ზე)
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartTotalElement = document.getElementById("cart-total");

    if (cartItemsContainer) {
        displayCart();
    }

    function displayCart() {
        let cart = JSON.parse(localStorage.getItem("gamerLootCart")) || [];
        cartItemsContainer.innerHTML = ""; // გასუფთავება კოპირების თავიდან ასაცილებლად
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="empty-cart-msg">თქვენი კალათა ცარიელია 👾</p>`;
            if (cartTotalElement) cartTotalElement.textContent = "0.00 GEL";
            return;
        }

        let total = 0;

        cart.forEach(item => {
            // ფასის ციფრად ქცევა ჯამისთვის (მაგ: "45.00 GEL" -> 45)
            const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, ""));
            total += numericPrice;

            // კალათის ნივთის HTML სტრუქტურა X ღილაკით
            const itemRow = document.createElement("div");
            itemRow.className = "cart-item";
            itemRow.innerHTML = `
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <span class="cart-item-name">${item.name}</span>
                </div>
                <div class="cart-item-right">
                    <span class="cart-item-price">${item.price}</span>
                    <button class="remove-item-btn" data-id="${item.id}">×</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemRow);
        });

        if (cartTotalElement) {
            cartTotalElement.textContent = `${total.toFixed(2)} GEL`;
        }

        // წაშლის (X) ღილაკების გააქტიურება
        const removeButtons = document.querySelectorAll(".remove-item-btn");
        removeButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                const idToRemove = e.target.getAttribute("data-id");
                let updatedCart = JSON.parse(localStorage.getItem("gamerLootCart")) || [];
                
                // ვფილტრავთ და ვაშორებთ წაშლილ ნივთს
                updatedCart = updatedCart.filter(item => item.id !== idToRemove);
                localStorage.setItem("gamerLootCart", JSON.stringify(updatedCart));
                
                // თავიდან გადავხატავთ განახლებულ კალათას
                displayCart();
            });
        });
    }

    // მობილურის მენიუს გადამრთველი (თუ გჭირდებათ)
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }
});