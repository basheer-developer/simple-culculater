let sum1 = +prompt("Enter your first number");
let symbol = prompt("Enter your symbol (+, -, *, /, %)");
let sum2 = +prompt("Enter your second number");

if (symbol === "+") {
    alert("Result = " + (sum1 + sum2));
}
else if (symbol === "-") {
    alert("Result = " + (sum1 - sum2));
}
else if (symbol === "*") {
    alert("Result = " + (sum1 * sum2));
}
else if (symbol === "/") {
    alert("Result = " + (sum1 / sum2));
}
else if (symbol === "%") {
    alert("Result = " + (sum1 % sum2));
}
else {
    alert("Incorrect symbol");
}