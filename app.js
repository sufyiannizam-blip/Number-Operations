function calculate() {
    let number = parseFloat(document.getElementById("num").value);

    if (number < 0 || isNaN(number)) {
        document.getElementById("result").innerHTML = "Please enter a valid positive number.";
        return;
    }

    let roundValue = Math.round(number);
    let floorValue = Math.floor(number);
    let ceilValue = Math.ceil(number);

    document.getElementById("result").innerHTML =
        "a. Number: " + number + "<br>" +
        "b. Round off value: " + roundValue + "<br>" +
        "c. Floor value: " + floorValue + "<br>" +
        "d. Ceil value: " + ceilValue;
}