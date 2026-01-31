const MENU = {
    espresso: { cost: 1.5 },
    latte: { cost: 2.5 },
    cappuccino: { cost: 3.0 }
};

function makeCoffee() {
    const messageEl = document.getElementById("message");
    const suggestionEl = document.getElementById("suggestion");

    messageEl.innerText = "";
    suggestionEl.innerHTML = "";

    // Get selected drink
    const drinkInput = document.querySelector('input[name="drink"]:checked');
    if (!drinkInput) {
        messageEl.innerText = "☕ Please choose a coffee first!";
        return;
    }

    const drink = drinkInput.value;

    // Get coin values (default 0)
    const q = Number(document.getElementById("quarters").value) || 0;
    const d = Number(document.getElementById("dimes").value) || 0;
    const n = Number(document.getElementById("nickels").value) || 0;
    const p = Number(document.getElementById("pennies").value) || 0;

    const money = q * 0.25 + d * 0.10 + n * 0.05 + p * 0.01;
    const cost = MENU[drink].cost;

    // If not enough money
    if (money < cost) {
        let affordable = null;

        for (let coffee in MENU) {
            if (MENU[coffee].cost <= money) {
                affordable = coffee;
                break;
            }
        }

        messageEl.innerText = "😢 Not enough money!";

        if (affordable) {
            suggestionEl.innerHTML = `
                <p class="suggestion">
                    💡 You can afford ${capitalize(affordable)} instead ☕
                </p>
                <button onclick="forceCoffee('${affordable}', ${money})">
                    ☕ Make ${capitalize(affordable)}
                </button>
            `;
        }

        return;
    }

    // Success
    const change = money - cost;
    showSuccess(drink, change);
}

// When user accepts suggestion
function forceCoffee(drink, money) {
    const change = money - MENU[drink].cost;
    showSuccess(drink, change);
}

// Success screen (replaces Flask redirect + success.html)
function showSuccess(drink, change) {
    document.body.innerHTML = `
        <div class="success-page">
            <div class="success-card">
                <h1>🎉 Your ${capitalize(drink)} is ready!</h1>
                <p class="final-text">
                    ${change > 0 ? `Change returned: $${change.toFixed(2)}` : ""}
                </p>
                <img 
                    src="https://th.bing.com/th/id/OIP.ZGPSwdMPZNzrqxbBHeWz9QHaE8?w=266&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                    alt="coffee"
                >
                <a href="" class="restart-btn">🔁 Order Another Coffee</a>
            </div>
        </div>
    `;
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
