const display = document.getElementById("display");

let num1 = "";
let num2 = "";
let operator = "";


function appendValue(value) {
    if (value === '+' || value === '-' || value === '*' || value === '/') {

        if (operator !== "") return;

        operator = value;
        display.value += value;
    } else {

        if (operator === "") {
            num1 += value;
        } else {
            num2 += value;
        }
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "";
    num1 = "";
    num2 = "";
    operator = "";
}


function calculate() {
    let result = 0;

    let n1 = Number(num1);
    let n2 = Number(num2);

    if (operator === '+') result = n1 + n2;
    else if (operator === '-') result = n1 - n2;
    else if (operator === '*') result = n1 * n2;
    else if (operator === '/') result = n2 !== 0 ? n1 / n2 : "Error";

    display.value = result;


    num1 = result.toString();
    num2 = "";
    operator = "";
}