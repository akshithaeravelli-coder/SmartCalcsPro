const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");

function append(value) {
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
        let expression = display.value;
        let result = eval(expression);

        addToHistory(expression + " = " + result);

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

function addToHistory(entry) {
    const li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);
}

document.addEventListener("keydown", function(event) {
    if (!isNaN(event.key) || "+-*/.%".includes(event.key)) {
        append(event.key);
    } else if (event.key === "Enter") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    }
});

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
});