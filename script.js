const container = document.getElementById("container");
const addContainer = document.getElementById("add-container");
const itemsContainer = document.getElementById("items-container");

const inputs = addContainer.querySelectorAll("input");
const addNewBtn = addContainer.querySelector(":scope > button");
const stages = addContainer.querySelectorAll(":scope > div");

let currentStage = 0;

addNewBtn.addEventListener("click", () => {
    addNewBtn.style.display = "none";
    stages[0].style.display = "flex";
});

stages.forEach((stage) => {
    const buttons = stage.querySelectorAll("button");
    const nextBtn = buttons[buttons.length - 1];
    const prevBtn = buttons.length > 1 ? buttons[0] : null;

    nextBtn.addEventListener("click", () => {
        if (!validateStage(currentStage)) return;

        if (stages[currentStage + 1]) {
            stages[currentStage].style.display = "none";
            currentStage++;
            stages[currentStage].style.display = "flex";
        } else {
            stages[currentStage].style.display = "none";
            addNewBtn.style.display = "block";
            currentStage = 0;

            const item_data = {
                name: inputs[0].value.trim(),
                currency: inputs[1].value.trim(),
                price: inputs[2].value.trim(),
                release_date: inputs[3].value.trim(),
                link: inputs[4].value.trim()
            };

            const items_data = JSON.parse(localStorage.getItem("items_data")) || [];
            items_data.push(item_data);
            localStorage.setItem("items_data", JSON.stringify(items_data));

            itemsContainer.insertAdjacentHTML("beforeend", createItem(item_data));
            inputs.forEach((input) => input.value = "");

            updateOpenButtons();
        }
    });

    prevBtn?.addEventListener("click", () => {
        stages[currentStage].style.display = "none";
        currentStage--;
        stages[currentStage].style.display = "flex";
    });
});

let items = [];
try {
    items = JSON.parse(localStorage.getItem("items_data")) || [];
} catch (err) {
    console.error(`Error fetching data: ${err}`);
    localStorage.setItem("items_data", JSON.stringify([]));
}

items.forEach((item) => {
    itemsContainer.insertAdjacentHTML("beforeend", createItem(item));
});
updateOpenButtons();

function validateStage(stageIndex) {
    stages[stageIndex].querySelectorAll("input").forEach((input) => {
        input.classList.remove("input-error");
    });

    if (stageIndex === 0) {
        if (!inputs[0].value.trim()) {
            inputs[0].classList.add("input-error");
            return false;
        }
    }

    if (stageIndex === 1) {
        const currency = inputs[1].value.trim();
        const price = inputs[2].value.trim().replace(",", ".");

        const bothEmpty = !currency && !price;
        const bothValid = currency && price && isNaN(currency) && !isNaN(price);

        if (!bothEmpty && !bothValid) {
            if (!currency || !isNaN(currency)) inputs[1].classList.add("input-error");
            if (!price || isNaN(price)) inputs[2].classList.add("input-error");
            return false;
        }
    }

    if (stageIndex === 3) {
        const link = inputs[4].value.trim();
        if (!link || !URL.canParse(link)) {
            inputs[4].classList.add("input-error");
            return false;
        }
    }

    return true;
}

function createItem({ name, release_date, currency, price, link }) {
    return `
        <div>
            <div>
                <h2>${name}</h2>
                <h2>${release_date}</h2>
            </div>
            ${currency && price ? `
                <div>
                    <h2>${currency}</h2>
                    <h2>${price}</h2>
                </div>
            ` : ""}
            <div>
                <h2>${link}</h2>
                <button class="open-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i></button>
            </div>
        </div>
    `;
}

function updateOpenButtons() {
    itemsContainer.querySelectorAll("button").forEach((button) => {
        button.onclick = (e) => {
            const toOpen = e.currentTarget.parentElement.querySelector("h2").textContent;
            openLink(toOpen);
        };
    });
}

function openLink(URL) {
    window.open(URL, "_blank", "noopener, noreferrer");
}

// Right click
// - Edit function
// - Delete function

// Total Items
// Open all button
// Sort:
// - Alphabethically
// - Price up/down (Number display only)