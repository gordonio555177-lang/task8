function appendToDisplay(value) {
const display = document.getElementById('display');

if (display.value === '0' || display.value === 'Error') {
display.value = value;
} else {
display.value += value;
}
}

function clearDisplay() {
    document.getElementById('display').value = '0';
}

function deleteLast() {
    const display = document.getElementById('display');
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

function calculate() {
    const display = document.getElementById('display');
    try {
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        
        if (!isValidExpression(expression)) {
            throw new Error('Invalid expression');
        }
        const result = Function('"use strict"; return (' + expression + ')')();
        
        if (isNaN(result) || !isFinite(result)) {
            throw new Error('Invalid result');
        }
        display.value = parseFloat(result.toFixed(10)).toString();
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

function isValidExpression(expression) {

    const invalidPatterns = [
        /[^0-9+\-*/.()\s]/g,
        /\.\./,
        /[+\-*/]{2,}/,
        /^[*/]/,
        /[+\-*/]$/
    ];

    if (!expression || expression.trim() === '') {
        return false;
    }
    
    for (const pattern of invalidPatterns) {
        if (pattern.test(expression)) {
            return false;
        }
    }
    
    let balance = 0;
    for (const char of expression) {
        if (char === '(') balance++;
        if (char === ')') balance--;
        if (balance < 0) return false;
    }
    
    return balance === 0;
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    }
    
    else if (key === '+') {
        appendToDisplay('+');
    }
    else if (key === '-') {
        appendToDisplay('-');
    }
    else if (key === '*') {
        appendToDisplay('×');
    }
    else if (key === '/') {
        event.preventDefault();
        appendToDisplay('÷');
    }
    else if (key === '.') {
        appendToDisplay('.');
    }
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    }
    else if (key === 'Backspace') {
        deleteLast();
    }
});

window.onload = function() {
    clearDisplay();
};
