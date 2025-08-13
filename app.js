
/*-------------------------------- Constants --------------------------------*/
const calculator = document.querySelector('#calculator'); // reference to the calculator element
const numbers = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0]; // array of number buttons
const operators = ['/', '*', '-', '+']; // array of operator buttons


/*-------------------------------- Variables --------------------------------*/
let userInput = ''; // stores the current user input
let msg; // stores error messages

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display'); // reference to the display element

/*----------------------------- Event Listeners -----------------------------*/
// here we will build our event listener
// to make our calculator work using the event delegation
// and the const numbers and operators


calculator.addEventListener('click', (event) => { // event listener for calculator clicks
  const btn = event.target; // reference to the clicked button '.target' means 
  // the element that triggered the event '.target' is a reference to the clicked element

  // Number button clicked
  if (btn.classList.contains('number')) { // btn.classList.contains('number') makes you run this branch 
    handleNumberClick(btn.innerText); // append the number to userInput using the syntax userInput += btn.innerText;
    return; // stop further handling
  }

  // Operator button clicked (/, *, -, +)
  if (btn.classList.contains('operator')) { 
    // btn.classList.contains('operator') checks if the clicked button is an operator
    handleOperatorClick(btn.innerText);
    return;
  }
//.innerText means the text content of the button


  // Equals button clicked
  if (btn.classList.contains('equals')) {// btn.classList.contains('equals') checks if the clicked button is the equals button
    calculate();// parse userInput, perform the calculation, and render the result
    return;
  }
});








/*-------------------------------- Functions --------------------------------*/
// i will use '//' to explain each line of code


function handleNumberClick(digit) { // handleNumberClick is called when a number button is clicked
  userInput =  userInput + digit; // 
  render(); // update the display
}

function handleOperatorClick(op) { 
  userInput += ' ' + op + ' ';
  render();
}

function calculate() {
  var parts = userInput.split(' ');
  var left = parseFloat(parts[0]);
  var operator = parts[1];
  var right = parseFloat(parts[2]);

  var result;


  if (operator === '+') {
    result = left + right;
  } else if (operator === '-') {
    result = left - right;
  } else if (operator === '*') {
    result = left * right;
  } else if (operator === '/') {
    result = left / right;
  } else {
    return;
  }

  userInput = String(result);
  render();
}


function render() {
  if (userInput === '') {
    display.innerText = '0';
  } else {
    display.innerText = userInput;
  }
}