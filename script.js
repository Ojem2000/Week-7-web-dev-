/* === Part 2: JavaScript Functions === */

// Function with parameters & return value
function calculateBoxSize(multiplier) {
  const baseSize = 100; // local scope variable
  return baseSize * multiplier; // returns a new value
}

// Function to dynamically change box size
function resizeBox(multiplier) {
  const box = document.getElementById("box");
  box.style.width = calculateBoxSize(multiplier) + "px";
  box.style.height = calculateBoxSize(multiplier) + "px";
}

// Reusable function to toggle modal visibility
function toggleModal(show) {
  const modal = document.getElementById("modal");
  if (show) {
    modal.classList.remove("hidden");
  } else {
    modal.classList.add("hidden");
  }
}

/* === Part 3: Combining CSS + JS === */

// Open modal on button click
document.getElementById("open-modal").addEventListener("click", function () {
  toggleModal(true);
});

// Close modal on button click
document.getElementById("close-modal").addEventListener("click", function () {
  toggleModal(false);
});

// Resize box every 3 seconds (time-based trigger)
let multiplier = 1;
setInterval(() => {
  multiplier = multiplier === 1 ? 1.5 : 1;
  resizeBox(multiplier);
}, 3000);
