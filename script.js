let result = document.getElementById("result");

/* Add value to display */
function append(value) {
    result.value += value;
}

/* Clear display */
function clearResult() {
    result.value = "";
}

/* Delete last character */
function deleteChar() {
    result.value = result.value.slice(0, -1);
}

/* Calculate result */
function calculate() {
    try {
        result.value = eval(result.value);
    } catch {
        result.value = "Error";
    }
}

/* Scientific functions */

/* Trigonometric functions (in degrees) */
function sin() {
    result.value = Math.sin(toRadians(result.value));
}

function cos() {
    result.value = Math.cos(toRadians(result.value));
}

function tan() {
    result.value = Math.tan(toRadians(result.value));
}

/* Logarithm base 10 */
function log() {
    result.value = Math.log10(result.value);
}

/* Square root */
function sqrt() {
    result.value = Math.sqrt(result.value);
}

/* Power (square) */
function power() {
    result.value = Math.pow(result.value, 2);
}

/* Convert degrees to radians */
function toRadians(deg) {
    return deg * (Math.PI / 180);
}
