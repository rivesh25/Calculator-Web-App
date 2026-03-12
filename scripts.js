let string = "";
const display = document.querySelector('.display-text');
const buttons = document.querySelectorAll('.btn');
const operatorMap = { '÷': '/', '×': '*', '−': '-' };
const trailingOperator = /[+\-*/.]$/;

buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerHTML;

        if (value === '=') {
            if (!string || trailingOperator.test(string)) return;
            try {
                string = String(parseFloat(eval(string).toFixed(10)));
                display.innerHTML = string;
            } catch {
                display.innerHTML = "Error";
                string = "";
            }
        }
        else if (value === 'AC') {
            string = "";
            display.innerHTML = string;
        }
        else if (value === '+/-') {
            if (!string) return;
            string = string.charAt(0) === '-' ? string.slice(1) : '-' + string;
            display.innerHTML = string;
        }
        else if (value === '%') {
            if (!string) return;
            string = String(parseFloat(eval(string).toFixed(10)) / 100);
            display.innerHTML = string;
        }
        else {
            const mapped = operatorMap[value] ?? value;
            if (trailingOperator.test(string) && trailingOperator.test(mapped)) {
                string = string.slice(0, -1) + mapped;
            } else {
                string += mapped;
            }
            display.innerHTML = string;
        }
    });
});