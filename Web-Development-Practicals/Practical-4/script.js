function calculate(operator) {

    let a = Number(document.getElementById("num1").value);

    let b = Number(document.getElementById("num2").value);

    let result;

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        document.getElementById("result").innerHTML =
            "Please enter both numbers";
        return;
    }

    if (operator === "+") {
        result = a + b;
    }

    else if (operator === "-") {
        result = a - b;
    }

    else if (operator === "*") {
        result = a * b;
    }

    else if (operator === "/") {

        if (b === 0) {
            document.getElementById("result").innerHTML =
                "Cannot divide by zero";
            return;
        }

        result = a / b;
    }

    document.getElementById("result").innerHTML =
        "Result: " + result;
}