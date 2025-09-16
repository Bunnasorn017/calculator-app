document.addEventListener('DOMContentLoaded', () => {
    const result = document.getElementById('result');
    const buttons = document.querySelectorAll('button');
    
    let currentNumber = '';
    let firstOperand = null;
    let operator = null;
    let shouldResetScreen = false;
    let isShowingResult = false;
    let isEnteringSecondNumber = false;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            if (button.classList.contains('number')) {
                if (isShowingResult) {
                    clear();
                    isShowingResult = false;
                }
                handleNumber(button.textContent);
            } else if (button.classList.contains('operator')) {
                isShowingResult = false;
                isEnteringSecondNumber = false;
                handleOperator(button.textContent);
            } else if (button.classList.contains('equals')) {
                handleEquals();
                isShowingResult = true;
                isEnteringSecondNumber = false;
            } else if (button.classList.contains('decimal')) {
                handleDecimal();
            } else if (button.classList.contains('clear')) {
                clear();
                isShowingResult = false;
                isEnteringSecondNumber = false;
            }
        });
    });

    function handleNumber(number) {
        if (shouldResetScreen) {
            currentNumber = number;
            shouldResetScreen = false;
            isEnteringSecondNumber = true;
        } else {
            currentNumber = currentNumber === '0' ? number : currentNumber + number;
        }
        
        if (isEnteringSecondNumber) {
            result.value = `${firstOperand} ${operator} ${currentNumber}`;
        } else {
            result.value = currentNumber;
        }
    }

    function handleOperator(op) {
        if (operator !== null && isEnteringSecondNumber) {
            handleEquals();
        }
        firstOperand = parseFloat(currentNumber);
        operator = op;
        result.value = `${firstOperand} ${operator} `;
        shouldResetScreen = true;
    }

    function handleEquals() {
        if (operator === null) return;
        const secondOperand = parseFloat(currentNumber);
        let computation = calculate(firstOperand, secondOperand, operator);
        result.value = computation;
        currentNumber = computation.toString();
        operator = null;
    }

    function handleDecimal() {
        if (!currentNumber.includes('.')) {
            currentNumber = currentNumber + '.';
            if (isEnteringSecondNumber) {
                result.value = `${firstOperand} ${operator} ${currentNumber}`;
            } else {
                result.value = currentNumber;
            }
        }
    }

    function clear() {
        result.value = '0';
        currentNumber = '0';
        firstOperand = null;
        operator = null;
        shouldResetScreen = false;
        isEnteringSecondNumber = false;
    }

    function calculate(first, second, op) {
        switch (op) {
            case '+':
                return first + second;
            case '-':
                return first - second;
            case '×':
                return first * second;
            case '÷':
                return second === 0 ? 'Error' : first / second;
            case '%':
                return first % second;
            case '±':
                return -first;
            default:
                return second;
        }
    }
});