const display = document.getElementById('display');
let currentInput = '0';      
let previousInput = '';    
let operator = null;   
let shouldResetDisplay = false;
let justEvaluated = false;  

function updateDisplay() {
    display.textContent = currentInput;
}

function inputNumber(value) {
    if (shouldResetDisplay) {
        currentInput = value;
        shouldResetDisplay = false;
        justEvaluated = false;
    } else {
        if (value === '.' && currentInput.includes('.')) return;
        if (currentInput === '0' && value !== '.') {
            currentInput = value;
        } else {
            currentInput += value;
        }
    }
    updateDisplay();
}

function handleOperator(action) {
    const currentNumber = parseFloat(currentInput);
    
    if (operator && !shouldResetDisplay && !justEvaluated) {
        const result = compute(parseFloat(previousInput), currentNumber, operator);
        currentInput = String(result);
        updateDisplay();
        previousInput = currentInput;
    } else {
        previousInput = currentInput;
    }

    if (action === 'sqrt') {
        const num = parseFloat(currentInput);
        if (num < 0) {
            currentInput = 'Error';
            updateDisplay();
            operator = null;
            previousInput = '';
            shouldResetDisplay = true;
            return;
        }
        const result = Math.sqrt(num);
        currentInput = String(result);
        updateDisplay();
        operator = null;
        previousInput = currentInput;
        shouldResetDisplay = true;
        justEvaluated = true;
        return;
    }

    if (action === 'power') {
        operator = 'power';
        shouldResetDisplay = true;
        justEvaluated = false;
        previousInput = currentInput;
        return;
    }

    operator = action;
    shouldResetDisplay = true;
    justEvaluated = false;
}

function compute(num1, num2, op) {
    switch (op) {
        case 'add': return num1 + num2;
        case 'subtract': return num1 - num2;
        case 'multiply': return num1 * num2;
        case 'divide': 
            if (num2 === 0) return 'Error';
            return num1 / num2;
        case 'power': return Math.pow(num1, num2);
        default: return num2;
    }
}

function calculate() {
    if (!operator || shouldResetDisplay) {
        if (operator && justEvaluated) {
            return;
        }
        return;
    }

    const currentNumber = parseFloat(currentInput);
    const prevNumber = parseFloat(previousInput);
    
    if (isNaN(prevNumber) || isNaN(currentNumber)) {
        currentInput = 'Error';
        updateDisplay();
        operator = null;
        previousInput = '';
        shouldResetDisplay = true;
        return;
    }

    const result = compute(prevNumber, currentNumber, operator);
    currentInput = String(result);
    updateDisplay();
    operator = null;
    previousInput = currentInput;
    shouldResetDisplay = true;
    justEvaluated = true;
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    justEvaluated = false;
    updateDisplay();
}

function deleteLast() {
    if (shouldResetDisplay || justEvaluated) {
        clearAll();
        return;
    }
    if (currentInput.length === 1) {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

document.querySelector('.buttons').addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (value !== undefined) {
        inputNumber(value);
        return;
    }

    if (action === 'clear') {
        clearAll();
        return;
    }
    if (action === 'delete') {
        deleteLast();
        return;
    }
    if (action === 'calculate') {
        calculate();
        return;
    }

    if (action) {
        handleOperator(action);
    }
});

updateDisplay();