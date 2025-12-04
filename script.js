const buttons = document.querySelectorAll(".btn");
const takeBill = document.querySelector(".takeBill");
const textNumber = document.querySelector(".textNumber");
const costum = document.querySelector(".costum");
const totalA = document.querySelector(".totalA");
const totalB = document.querySelector(".totalB");
const reset = document.querySelector(".reset");
const errorText = document.querySelector(".error-text");


let currentRate = 0;

function calculate(rate) {
    const bill = Number(takeBill.value) || 0;
    const people = Number(textNumber.value) || 0;

    if (people < 1) {
        errorText.style.display = "block";
        errorText.style.color="red"
        totalA.textContent = "0.00$";
        totalB.textContent = "0.00$";
        return;
    }

    errorText.style.display = "none";

    const tipAmount = bill * (rate / 100);
    const tipPerPerson = tipAmount / people;
    const totalPerPerson = (bill / people) + tipPerPerson;

    totalA.textContent = tipPerPerson.toFixed(2) + "$";
    totalB.textContent = totalPerPerson.toFixed(2) + "$";
}

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        currentRate = Number(e.target.dataset.rate);
        calculate(currentRate);
    });
});


costum.addEventListener("input", (e) => {
    currentRate = Number(e.target.value) || 0;
    calculate(currentRate);
});


takeBill.addEventListener("input", () => calculate(currentRate));
textNumber.addEventListener("input", () => calculate(currentRate));

reset.addEventListener("click", () => {
    takeBill.value = "";
    textNumber.value = "";
    costum.value = "";
    totalA.textContent = "0.00$";
    totalB.textContent = "0.00$";
    currentRate = 0;
    errorText.style.display = "none";
});
