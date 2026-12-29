console.log("app.js loaded");

const slotsContainer = document.getElementById("slots");
const button = document.getElementById("roll");
const filterToggle = document.getElementById("filter-toggle");
const filterPanel = document.getElementById("filter-panel");
const songListEl = document.getElementById("song-list");
const songSearchEl = document.getElementById("song-search");
const ngOnlyToggle = document.getElementById("ng-only-toggle");
const rollSongToggle = document.getElementById("roll-song-toggle");

const SPIN_MS = 25;
const FIRST_LAND = 1300;
const LAND_DELAY = 850;

let slots = [];
let rollSong = true; // default ON

// Find the Song category inside categories (no standalone songCategory needed)
const songCategory = categories.find(c => c.isSong);

filterToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    filterPanel.classList.toggle("hidden");
});

function getActiveCategories() {
    return rollSong ? categories : categories.filter(c => !c.isSong);
}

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
    const bottomLabel = category.isSong ? value.artist : category.name;
    const ngLine = value.newgroundsid
        ? `<p class="song-ng">NG: ${value.newgroundsid}</p>`
        : "";

    slot.innerHTML = `
        <img src="${value.img}" alt="${value.name}">
        <p class="boss">${value.name}</p>
        <p class="game">${bottomLabel}</p>
        ${ngLine}
    `;
}

function pickAllCategories() {
    return getActiveCategories().map(category => {
        const values = category.values;
        if (values.length === 0) return { category, value: null };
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
            if (targetCategory.values.length === 0) return;
            const randomVal = targetCategory.values[Math.floor(Math.random() * targetCategory.values.length)];
            renderSlot(slot, targetCategory, randomVal);
        }, SPIN_MS);

        setTimeout(() => {
            clearInterval(spinTimer);
            if (picked[i] && picked[i].value) {
                renderSlot(slot, picked[i].category, picked[i].value);
                slot.classList.add("landed");
                setTimeout(() => slot.classList.remove("landed"), 400);
            } else {
                slot.innerHTML = '<p class="empty">No values selected</p>';
            }
            if (i === slots.length - 1) button.disabled = false;
        }, FIRST_LAND + i * LAND_DELAY);
    });
}

// Build the song checkboxes
songs.forEach((song, i) => {
    const label = document.createElement("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = true;
    cb.className = "song-check";
    cb.dataset.index = i;
    cb.dataset.search = `${song.name} ${song.artist}`.toLowerCase();
    cb.dataset.ng = song.newgroundsid ? "1" : "";
    cb.dataset.cf = song.copyrightFree ? "1" : "";

    const ngMark = song.newgroundsid ? " [NG]" : "";
    label.appendChild(cb);
    label.appendChild(document.createTextNode(`${song.name} - ${song.artist}${ngMark}`));
    songListEl.appendChild(label);
});

function refreshSongPool() {
    if (!songCategory) return;
    const active = [...songListEl.querySelectorAll(".song-check")]
        .filter(cb => cb.checked && cb.closest("label").style.display !== "none")
        .map(cb => songs[parseInt(cb.dataset.index, 10)]);
    songCategory.values = active;
}

function applyFilters() {
    const term = songSearchEl.value.toLowerCase();
    const ngOnly = ngOnlyToggle.checked;
    const cfOnly = document.getElementById("cf-only-toggle").checked;

    songListEl.querySelectorAll("label").forEach(label => {
        const cb = label.querySelector(".song-check");
        const matchesSearch = cb.dataset.search.includes(term);
        const matchesNG = !ngOnly || cb.dataset.ng === "1";
        const matchesCF = !cfOnly || cb.dataset.cf === "1";
        label.style.display = (matchesSearch && matchesNG && matchesCF) ? "" : "none";
    });

    refreshSongPool();
}

songSearchEl.addEventListener("input", applyFilters);
ngOnlyToggle.addEventListener("change", applyFilters);
songListEl.addEventListener("change", refreshSongPool);

document.getElementById("song-select-all").addEventListener("click", () => {
    songListEl.querySelectorAll("label").forEach(label => {
        if (label.style.display !== "none") {
            label.querySelector(".song-check").checked = true;
        }
    });
    refreshSongPool();
});

document.getElementById("song-deselect-all").addEventListener("click", () => {
    songListEl.querySelectorAll("label").forEach(label => {
        if (label.style.display !== "none") {
            label.querySelector(".song-check").checked = false;
        }
    });
    refreshSongPool();
});

// Top-of-panel "Roll a Song" toggle
rollSongToggle.addEventListener("change", () => {
    rollSong = rollSongToggle.checked;
    renderSlots(getActiveCategories().length);
});

refreshSongPool();
rollSong = rollSongToggle.checked;
renderSlots(getActiveCategories().length);
button.addEventListener("click", roll);


// Submit a song or smth
const submitToggle = document.getElementById("submit-toggle");
const submitPanel = document.getElementById("submit-panel");
const songForm = document.getElementById("song-form");

submitToggle.addEventListener("click", () => {
    // Close filter panel when opening submit panel, to avoid overlap
    filterPanel.classList.add("hidden");
    submitPanel.classList.toggle("hidden");
});

songForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("sub-name").value.trim();
    const artist = document.getElementById("sub-artist").value.trim();
    const ngid = document.getElementById("sub-ngid").value.trim();
    const cf = document.getElementById("sub-cf").checked;

    if (!name || !artist) {
        alert("Please fill in song name and artist.");
        return;
    }

    const title = `Song submission: ${name} by ${artist}`;

    const body = [
        `**Song:** ${name}`,
        `**Artist:** ${artist}`,
        `**Newgrounds ID:** ${ngid || "(none)"}`,
        `**Copyright Free:** ${cf ? "Yes" : "No"}`,
        ``,
        `**Album Cover:** *(drag & drop image here)*`,
        ``,


        `*Submitted via the GD Level Randomizer form.*`
    ].join("\n");

    const url = "https://github.com/Shiftrix/GD-Level-Rando/issues/new"
        + "?title=" + encodeURIComponent(title)
        + "&body=" + encodeURIComponent(body)
        + "&labels=song-submission";

    window.open(url, "_blank");
});

document.getElementById("submit-close").addEventListener("click", () => {
    submitPanel.classList.add("hidden");
});

document.getElementById("cf-only-toggle").addEventListener("change", applyFilters);