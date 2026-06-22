const display = document.getElementById("display");
const themeToggle = document.getElementById("themeToggle");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value.replace(/%/g, "/100");
        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}

function scientific(type) {
    try {
        let value = parseFloat(display.value);

        if (isNaN(value)) {
            display.value = "Error";
            return;
        }

        if (type === "sin") display.value = Math.sin(value);
        if (type === "cos") display.value = Math.cos(value);
        if (type === "tan") display.value = Math.tan(value);
        if (type === "log") display.value = Math.log10(value);
        if (type === "ln") display.value = Math.log(value);
        if (type === "sqrt") display.value = Math.sqrt(value);
        if (type === "square") display.value = value ** 2;

    } catch {
        display.value = "Error";
    }
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ("0123456789+-*/().".includes(key)) {
        appendValue(key);
    }

    if (key === "Enter") {
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }
});