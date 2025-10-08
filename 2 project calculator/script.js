let display = document.getElementById('display');
let buttons = document.querySelectorAll('button');
let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    let buttonValue = button.innerText;

    if (button.classList.contains('num')) {
      currentInput += buttonValue;
      display.value = currentInput;
    }

    if (button.classList.contains('operator')) {
      if (previousInput !== '' && currentInput !== '') {
        calculate();
      }
      operator = buttonValue;
      previousInput = currentInput;
      currentInput = '';
    }

    if (button.id === 'clear') {
      currentInput = '';
      previousInput = '';
      operator = '';
      display.value = '0';
    }

    if (button.id === 'delete') {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput || '0';
    }

    if (button.id === 'equals') {
      if (previousInput !== '' && currentInput !== '') {
        calculate();
      }
    }

    if (button.id === 'percent') {
      if (currentInput !== '') {
        currentInput = (parseFloat(currentInput) / 100).toString();
        display.value = currentInput;
      }
    }
  });
});

function calculate() {
  let result;
  let num1 = parseFloat(previousInput);
  let num2 = parseFloat(currentInput);

  if (isNaN(num1) || isNaN(num2)) {
    return;
  }

  if (operator === '+') {
    result = num1 + num2;
  } else if (operator === '-') {
    result = num1 - num2;
  } else if (operator === '*') {
    result = num1 * num2;
  } else if (operator === '/') {
    if (num2 === 0) {
      display.value = "Error"; 
      currentInput = '';
      previousInput = '';
      operator = '';
      return;
    }
    result = num1 / num2;
  }

  display.value = result;
  currentInput = result.toString();
  previousInput = '';
  operator = '';
}
 
