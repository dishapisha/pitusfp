const name = document.getElementById("name");
const birthYear = document.getElementById("birthYear");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const output = document.getElementById("output");


function calculateAge(event) {

    event.preventDefault();

    let currentYear = 2026;

    let age = currentYear - birthYear.value;


    output.innerHTML =
        "Hello " + name.value +
        "<br>Your age is " + age + " years old.";

}


calculateBtn.addEventListener("click", calculateAge);


function resetValues() {

    name.value = "";
    birthYear.value = "";
    output.innerHTML = "";

}


resetBtn.addEventListener("click", resetValues);