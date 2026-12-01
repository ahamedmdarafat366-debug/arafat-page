// Button click - change text
function changeText() {
    document.getElementById("text").innerText = "ani's husband";
}

// Live Input Show
document.getElementById("nameInput").addEventListener("keyup", function() {
    let value = this.value;
    document.getElementById("output").innerText = "You typed: " + value;
});

// Calculator
function add() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    document.getElementById("result").innerText = "Result: " + (a / b);
}
