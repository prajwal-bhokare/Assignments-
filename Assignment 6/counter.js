// Get elements from the DOM
const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");

// Initial counter value
let count = 0;

// Update counter value and color
function updateDisplay() {
    countDisplay.textContent = count;

    if (count > 0) {
        countDisplay.style.color = "green";
    } else if (count < 0) {
        countDisplay.style.color = "red";
    } else {
        countDisplay.style.color = "black";
    }
}

// Increase counter by 1
incrementBtn.addEventListener("click", function () {
    count++;
    updateDisplay();
});

// Decrease counter by 1
decrementBtn.addEventListener("click", function () {
    count--;
    updateDisplay();
});

// Reset counter to 0
resetBtn.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});
