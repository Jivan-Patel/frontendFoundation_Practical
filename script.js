var countDisplay = document.querySelector(".countNum");
var incBtn = document.querySelector(".inc");
var decBtn = document.querySelector(".dec");

var count = 0;

function onload() {
    let temp = localStorage.getItem("Counter");
    if (temp != null) {
        count = temp;
    }
    else {
        count = 0;
    }

    countDisplay.textContent = count;
}

function incCount() {
    count++;
    localStorage.setItem("Counter", count);
    countDisplay.textContent = count;
}
function decCount() {
    count--;
    localStorage.setItem("Counter", count);
    countDisplay.textContent = count;
}

onload();
incBtn.addEventListener("click", incCount);
decBtn.addEventListener("click", decCount);