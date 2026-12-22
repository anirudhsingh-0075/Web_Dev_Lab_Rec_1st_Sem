function calculate(operation) {
    const val1 = document.getElementById("num1").value;
    const val2 = document.getElementById("num2").value;
    const resultElement = document.getElementById("result");

    if (val1 === "" || val2 === "") {
        resultElement.textContent = "Please enter both numbers";
        return;
    }

    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);
    let result;

    switch (operation) {
        case "add":
            result = num1 + num2;
            break;
        case "subtract":
            result = num1 - num2;
            break;
        case "multiply":
            result = num1 * num2;
            break;
        case "divide":
            if (num2 === 0) {
                resultElement.textContent = "Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;
        default:
            resultElement.textContent = "Invalid operation";
            return;
    }

    // Round cleanly if decimal is very long
    resultElement.textContent = Number.isInteger(result)
        ? result
        : parseFloat(result.toFixed(6));
}

function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").textContent = "—";
}
