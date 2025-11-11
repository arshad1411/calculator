let display = document.getElementById("display");

// ✅ Function 1: Add a character to the display
function append(value) {
  display.value += value; // Adds the clicked or typed value
}

// ✅ Function 2: Clear the entire display
function clearDisplay() {
  display.value = ""; // Clears all content
}

// ✅ Function 3: Delete the last character
function deleteLast() {
  display.value = display.value.slice(0, -1); // Removes the last entered character
}

// ✅ Function 4: Calculate the expression
function calculate() {
  try {
    display.value = eval(display.value); // Evaluates the string expression
  } catch (error) {
    display.value = "Error";
  }
}

// ✅ Function 5: Add Keyboard Support
document.addEventListener("keydown", function (event) {
  if ((event.key >= "0" && event.key <= "9") || "+-*/.%".includes(event.key)) {
    append(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
