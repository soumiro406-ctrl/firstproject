const mainDisplay = document.getElementById("mainDisplay");
const historyDisplay = document.getElementById("historyDisplay");

let currentInput = "0";
let history = "";

function updateDisplay() {
    mainDisplay.textContent = currentInput;
    historyDisplay.textContent = history;
}

function appendNumber(num) {
    if (currentInput === "0") {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendDecimal() {
    const parts = currentInput.split(/[+\-*/]/);
    const last = parts[parts.length - 1];
    if (!last.includes(".")) {
        currentInput += ".";
        updateDisplay();
    }
}

function appendOperator(op) {
    const lastChar = currentInput.slice(-1);

    if ("+-*/".includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }

    updateDisplay();
}

function clearAll() {
    currentInput = "0";
    history = "";
    updateDisplay();
}

function backspace() {
    if (currentInput.length === 1) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    try {
        const expression = currentInput.replace(/×/g, "*");
        const result = eval(expression);

        history = currentInput + " =";
        currentInput = result.toString();
    } catch {
        currentInput = "Error";
    }

    updateDisplay();
}

function percentage() {
    try {
        currentInput = (parseFloat(currentInput) / 100).toString();
    } catch {
        currentInput = "Error";
    }

    updateDisplay();
}

function square() {
    try {
        currentInput = Math.pow(parseFloat(currentInput), 2).toString();
    } catch {
        currentInput = "Error";
    }

    updateDisplay();
}

function sqrt() {
    try {
        currentInput = Math.sqrt(parseFloat(currentInput)).toString();
    } catch {
        currentInput = "Error";
    }

    updateDisplay();
}

function applyFunction(fn) {
    try {
        let value = parseFloat(currentInput);

        switch (fn) {
            case "sin":
                value = Math.sin(value * Math.PI / 180);
                break;
            case "cos":
                value = Math.cos(value * Math.PI / 180);
                break;
            case "tan":
                value = Math.tan(value * Math.PI / 180);
                break;
            case "log":
                value = Math.log10(value);
                break;
            case "ln":
                value = Math.log(value);
                break;
        }

        currentInput = value.toString();
    } catch {
        currentInput = "Error";
    }

    updateDisplay();
}

function insertPi() {
    currentInput = Math.PI.toString();
    updateDisplay();
}

// Button Events
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const text = btn.textContent.trim();

        if (!isNaN(text)) {
            appendNumber(text);
        } else {
            switch (text) {
                case ".":
                    appendDecimal();
                    break;

                case "+":
                case "-":
                case "/":
                case "×":
                    appendOperator(text === "×" ? "*" : text);
                    break;

                case "=":
                    calculate();
                    break;

                case "AC":
                    clearAll();
                    break;

                case "⌫":
                    backspace();
                    break;

                case "%":
                    percentage();
                    break;

                case "x²":
                    square();
                    break;

                case "√":
                    sqrt();
                    break;

                case "sin":
                case "cos":
                case "tan":
                case "log":
                case "ln":
                    applyFunction(text);
                    break;

                case "π":
                    insertPi();
                    break;
            }
        }
    });
});

// Keyboard Support
document.addEventListener("keydown", e => {
    const key = e.key;

    if (!isNaN(key)) appendNumber(key);
    else if (key === ".") appendDecimal();
    else if (["+", "-", "*", "/"].includes(key)) appendOperator(key);
    else if (key === "Enter" || key === "=") calculate();
    else if (key === "Backspace") backspace();
    else if (key === "Escape") clearAll();
    else if (key === "%") percentage();
});

updateDisplay();