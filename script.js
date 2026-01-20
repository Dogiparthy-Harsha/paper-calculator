// ===================================
// Calculator Logic
// ===================================

// Get DOM elements
const form = document.getElementById('calculator-form');
const resultsContainer = document.getElementById('results-container');
const sheetValueElement = document.getElementById('sheet-value');
const reamValueElement = document.getElementById('ream-value');
const calculateBtn = document.getElementById('calculate-btn');

// Input elements
const lengthInput = document.getElementById('length');
const widthInput = document.getElementById('width');
const rateInput = document.getElementById('rate');
const gsmInput = document.getElementById('gsm');

// ===================================
// Calculation Functions
// ===================================

/**
 * Calculate Paper Weight (P.w.t)
 * Formula: ((L * W * GSM) / 100000) / 100
 * @param {number} length - Length in cm
 * @param {number} width - Width in cm
 * @param {number} gsm - GSM value
 * @returns {number} Paper weight in kg
 */
function calculatePaperWeight(length, width, gsm) {
    // Step 1: Calculate L * W * GSM
    const step1 = length * width * gsm;

    // Step 2: Divide by 100000
    const step2 = step1 / 100000;

    // Step 3: Divide by 100
    const step3 = step2 / 100;

    return step3;
}

/**
 * Calculate Ream Rate
 * Formula: ((P.w.t * 500) * (rate + (rate * 2.5))) / 100
 * @param {number} pwt - Paper weight
 * @param {number} rate - Rate per kg
 * @returns {number} Ream rate in currency
 */
function calculateReamRate(pwt, rate) {
    return (((pwt) * (rate + (rate * 2.5) / 100))) * 500;
}

/**
 * Calculate Sheet Rate
 * Formula: Ream Rate / 500
 * @param {number} reamRate - Ream rate
 * @returns {number} Sheet rate in currency
 */
function calculateSheetRate(reamRate) {
    return reamRate / 500;
}

/**
 * Format number with specified decimal places
 * @param {number} value - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number
 */
function formatNumber(value, decimals = 4) {
    return value.toFixed(decimals);
}

// ===================================
// Animation Functions
// ===================================

/**
 * Animate number from 0 to target value
 * @param {HTMLElement} element - Element to update
 * @param {number} targetValue - Final value
 * @param {number} duration - Animation duration in ms
 */
function animateNumber(element, targetValue, duration = 1000) {
    const startValue = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out cubic)
        const easeProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = startValue + (targetValue - startValue) * easeProgress;
        element.textContent = formatNumber(currentValue);

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            // Ensure final value is exact
            element.textContent = formatNumber(targetValue);
        }
    }

    requestAnimationFrame(update);
}

/**
 * Add success animation to button
 */
function buttonSuccessAnimation() {
    const btnText = calculateBtn.querySelector('.btn-text');
    const originalText = btnText.textContent;

    calculateBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    btnText.textContent = '✓ Calculated';

    setTimeout(() => {
        calculateBtn.style.background = '';
        btnText.textContent = originalText;
    }, 2000);
}

// ===================================
// Form Handling
// ===================================

/**
 * Handle form submission
 */
form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Get input values
    const length = parseFloat(lengthInput.value);
    const width = parseFloat(widthInput.value);
    const rate = parseFloat(rateInput.value);
    const gsm = parseFloat(gsmInput.value);

    // Validate inputs
    if (isNaN(length) || isNaN(width) || isNaN(rate) || isNaN(gsm)) {
        alert('Please fill in all fields with valid numbers');
        return;
    }

    if (length <= 0 || width <= 0 || rate <= 0 || gsm <= 0) {
        alert('All values must be greater than 0');
        return;
    }

    // Perform calculations
    const pwt = calculatePaperWeight(length, width, gsm);
    const reamRate = calculateReamRate(pwt, rate);
    const sheetRate = calculateSheetRate(reamRate);

    // Show results container with animation
    resultsContainer.classList.add('show');

    // Animate the results
    setTimeout(() => {
        animateNumber(sheetValueElement, sheetRate, 1200);
        animateNumber(reamValueElement, reamRate, 1200);
    }, 100);

    // Button success animation
    buttonSuccessAnimation();

    // Scroll to results smoothly
    setTimeout(() => {
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
});

// ===================================
// Input Validation & UX Enhancements
// ===================================

/**
 * Add real-time validation feedback
 */
function addInputValidation(input) {
    input.addEventListener('input', function () {
        const value = parseFloat(this.value);

        if (this.value !== '' && (isNaN(value) || value <= 0)) {
            this.style.borderColor = 'hsl(0, 70%, 50%)';
        } else {
            this.style.borderColor = '';
        }
    });
}

// Add validation to all inputs
[lengthInput, widthInput, rateInput, gsmInput].forEach(addInputValidation);

/**
 * Clear results when any input changes
 */
function clearResultsOnChange() {
    resultsContainer.classList.remove('show');
}

[lengthInput, widthInput, rateInput, gsmInput].forEach(input => {
    input.addEventListener('input', clearResultsOnChange);
});

// ===================================
// Keyboard Shortcuts
// ===================================

/**
 * Handle Enter key in inputs
 */
document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && document.activeElement.tagName === 'INPUT') {
        event.preventDefault();
        calculateBtn.click();
    }
});

// ===================================
// Initial Focus
// ===================================

// Focus first input on page load
window.addEventListener('load', function () {
    lengthInput.focus();
});

// ===================================
// Console Info
// ===================================

console.log('%c Paper Calculator Ready! ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 16px; padding: 8px 16px; border-radius: 8px;');
console.log('Outputs:');
console.log('1. Sheet Rate = Ream Rate ÷ 500');
console.log('2. Ream Rate');
