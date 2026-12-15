const input = document.getElementById("temp-input");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const button = document.getElementById("convert-btn");
const result = document.getElementById("result");

const symbols = {
    celsius: "°C",
    fahrenheit: "°F",
    kelvin: "K"
};

// Any unit -> Celsius
function toCelsius(value, unit) {
    if (unit === "fahrenheit") return (value - 32) * 5 / 9;
    if (unit === "kelvin") return value - 273.15;
    return value;
}

// Celsius -> any unit
function fromCelsius(value, unit) {
    if (unit === "fahrenheit") return value * 9 / 5 + 32;
    if (unit === "kelvin") return value + 273.15;
    return value;
}

function showMessage(text, isError) {
    result.textContent = text;
    result.classList.toggle("error", isError);
}

function convert() {
    if (input.value.trim() === "") {
        showMessage("Please enter a temperature.", true);
        return;
    }

    const value = Number(input.value);
    const celsius = toCelsius(value, fromUnit.value);

    // Nothing can be colder than absolute zero (-273.15 °C)
    if (celsius < -273.15 - 1e-9) {
        showMessage("That is below absolute zero. Please enter a higher value.", true);
        return;
    }

    const converted = fromCelsius(celsius, toUnit.value);
    const rounded = Math.round(converted * 100) / 100;

    showMessage(
        value + " " + symbols[fromUnit.value] + " = " + rounded + " " + symbols[toUnit.value],
        false
    );
}

button.addEventListener("click", convert);

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        convert();
    }
});