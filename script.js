console.log("NOVEX NEW SCRIPT LOADED!");

let items = [];
let subtotal = 0;

const customerInput = document.getElementById("customer");
const membershipInput = document.getElementById("membership");

const itemNameInput = document.getElementById("item-name");
const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");

const addButton = document.getElementById("add-item");
const itemList = document.getElementById("item-list");

const subtotalDisplay = document.getElementById("subtotal");
const discountDisplay = document.getElementById("discount");
const finalAmountDisplay = document.getElementById("final-amount");

const generateButton = document.getElementById("generate-bill");

console.log("Add button:", addButton);
console.log("Item name:", itemNameInput);
console.log("Price:", priceInput);
console.log("Quantity:", quantityInput);
console.log("Item table:", itemList);


// ADD ITEM BUTTON

addButton.addEventListener("click", function() {

    const itemName = itemNameInput.value.trim();
    const price = Number(priceInput.value);
    const quantity = Number(quantityInput.value);

    if (itemName === "") {
        alert("Please enter item name!");
        return;
    }

    if (price <= 0 || priceInput.value === "") {
        alert("Enter a valid price!");
        return;
    }

    if (quantity <= 0 || quantityInput.value === "") {
        alert("Enter a valid quantity!");
        return;
    }

    const itemTotal = price * quantity;

    items.push({
        name: itemName,
        price: price,
        quantity: quantity,
        total: itemTotal
    });

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${itemName}</td>
        <td>₹${price.toFixed(2)}</td>
        <td>${quantity}</td>
        <td>₹${itemTotal.toFixed(2)}</td>
    `;

    itemList.appendChild(row);

    subtotal += itemTotal;

    updateBill();

    itemNameInput.value = "";
    priceInput.value = "";
    quantityInput.value = "";

    itemNameInput.focus();

});


// MEMBERSHIP CHANGE

membershipInput.addEventListener("change", updateBill);


// BILL PREVIEW

function updateBill() {

    let discountRate = 0;

    const membership = membershipInput.value;

    if (subtotal >= 2000) {

        if (membership === "silver") {
            discountRate = 0.05;
        }

        else if (membership === "gold") {
            discountRate = 0.10;
        }

        else if (membership === "platinum") {
            discountRate = 0.20;
        }

    }

    const discount = subtotal * discountRate;

    const finalAmount = subtotal - discount;

    subtotalDisplay.textContent = subtotal.toFixed(2);

    discountDisplay.textContent = discount.toFixed(2);

    finalAmountDisplay.textContent = finalAmount.toFixed(2);

}


// GENERATE BILL - PYTHON FLASK BACKEND

generateButton.addEventListener("click", async function () {

    const customerName = customerInput.value.trim();

    if (customerName === "") {
        alert("Please enter customer name!");
        return;
    }

    if (items.length === 0) {
        alert("Please add at least one item!");
        return;
    }

    try {

        const response = await fetch("/calculate", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                customer: customerName,
                items: items,
                membership: membershipInput.value
            })
        });

        if (!response.ok) {
            throw new Error("Bill calculation failed!");
        }

        const result = await response.json();

        // Update bill preview
        subtotalDisplay.textContent = result.subtotal.toFixed(2);
        discountDisplay.textContent = result.discount.toFixed(2);
        finalAmountDisplay.textContent = result.final_amount.toFixed(2);

        result.items = items;
result.membership = membershipInput.value;

sessionStorage.setItem("novexBill", JSON.stringify(result));

window.location.href = "/receipt";
    }

    catch (error) {

        alert("Server error! Check Flask terminal.");

        console.error(error);

    }

});
