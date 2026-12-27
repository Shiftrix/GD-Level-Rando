console.log("app.js loaded");

const slotsContainer = document.getElementById("slots");
const button = document.getElementById("roll");

const SPIN_MS = 25;
const FIRST_LAND = 1300;
const LAND_DELAY = 850;

let slots = [];

function renderSlots(n) {
    slotsContainer.innerHTML = "";
    slots = [];
    for (let i = 0; i < n; i++) {
        const slot = document.createElement("div");
        slot.className = "slot";
        slot.addEventListener("click", () => slot.classList.toggle("done"));
        slotsContainer.appendChild(slot);
        slots.push(slot);
    }
}

function renderSlot(slot, category, value) {
    slot.innerHTML = `
        <img src="${value.img}" alt="${value.name}">
        <p class="boss">${value.name}</p>
        <p class="game">${category.name}</p>
    `;
}

function pickAllCategories() {
    return categories.map(category => {
        const values = category.values;
        const value = values[Math.floor(Math.random() * values.length)];
        return { category, value };
    });
}

function roll() {
    slotsContainer.classList.add("shaking");
    setTimeout(() => slotsContainer.classList.remove("shaking"), 300);
    slots.forEach(slot => slot.classList.remove("done"));

    button.disabled = true;
    const picked = pickAllCategories();

    slots.forEach((slot, i) => {
        const targetCategory = picked[i].category;

        const spinTimer = setInterval(() => {
            const randomVal = targetCategory.values[Math.floor(Math.random() * targetCategory.values.length)];
            renderSlot(slot, targetCategory, randomVal);
        }, SPIN_MS);

        setTimeout(() => {
            clearInterval(spinTimer);
            if (picked[i]) {
                renderSlot(slot, picked[i].category, picked[i].value);
                slot.classList.add("landed");
                setTimeout(() => slot.classList.remove("landed"), 400);
            }
            if (i === slots.length - 1) button.disabled = false;
        }, FIRST_LAND + i * LAND_DELAY);
    });
}

renderSlots(categories.length);
button.addEventListener("click", roll);