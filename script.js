const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');
let currentValue = '0';
let overwrite = true;

function updateDisplay() {
  display.textContent = currentValue;
}

function appendCharacter(char) {
  if (overwrite) {
    currentValue = char === '.' ? '0.' : char;
    overwrite = false;
    return;
  }

  if (char === '.' && currentValue.includes('.')) return;
  currentValue += char;
}

function clearDisplay() {
  currentValue = '0';
  overwrite = true;
}

function compute() {
  try {
    const result = eval(currentValue);
    currentValue = String(result);
    overwrite = true;
  } catch (error) {
    currentValue = 'Error';
    overwrite = true;
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;

    if (button.id === 'clear') {
      clearDisplay();
    } else if (button.id === 'equals') {
      compute();
    } else if (value) {
      if (currentValue === '0' && value !== '.') {
        currentValue = value;
        overwrite = false;
      } else {
        appendCharacter(value);
      }
    }

    updateDisplay();
  });
});

updateDisplay();
