function convertToNumber(value) {
    const result = Number(value);

    if (Number.isNaN(result)) {
        return NaN;
    }

    return result;
}
function normalizeBoolean(value) {
    if (value === true || value === "true") {
        return true;
    }

    if (value === false || value === "false") {
        return false;
    }

    return false;
}
function describeValue(value) {
    if (value === null) {
        return `The value is null and its type is null.`;
    }

    return `The value is ${value} and its type is ${typeof value}.`;
}


function calculateBill(amount, taxPercentage, discountPercent) {
    const billAmount = Number(amount);
    const tax = Number(taxPercentage);
    const discount = Number(discountPercent);

    if (
        Number.isNaN(billAmount) ||
        Number.isNaN(tax) || 
        Number.isNaN(discount)
    ) {
        return NaN;
    }

    if (
        billAmount < 0 ||
        tax < 0 || 
        discount < 0 ||
        discount>100
    ) {
        return NaN;
    }

    const taxAmount = billAmount * tax / 100;
    const discountAmount = billAmount * discount / 100;
    const finalAmount = billAmount + taxAmount - discountAmount;
    return Number(finalAmount.toFixed(2));

}

function isEligible(age, hasConsent) {
    const convertedAge = Number(age);
    const convertedConsent = normalizeBoolean(hasConsent);

    if (Number.isNaN(convertedAge)) {
        return false;
    }
    return convertedAge >= 18 && convertedConsent === true;
}


function demonstrateVarScope() {
    var message = "outside";

    if (true) {
        var message = "inside";
        console.log("Inside block:", message);
    }

    console.log("Outside block:", message);
}



function demonstrateLetScope() {
    let message = "outside";

    if (true) {
        let message = "inside";
        console.log("Inside block:", message);
    }

    console.log("Outside block:", message);
}


function demonstrateConstReassignment() {
    const value = 10;

    try {
        value = 20;
    } catch (error) {
        console.log("Const reassignment error:", error.message);
    }
}

function greet(name) {
    return `Hello ${name}`;
}


// console.log(welcome("Ramya"));
// This would cause a ReferenceError because welcome is in the temporal dead zone.
const welcome = function (name) {
    return `Welcome ${name}`;
}


function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function applyOperation(a, b, operation) {
    if (typeof operation !== "function") {
        throw new Error("Operation must be a function.");
    }

    return operation(a, b);
}


function createMultiplier(factor) {
    return function (number) {
        return number * factor;
    };
}


function executeLater(message, callback) {
    if (typeof callback !== "function") {
        throw new Error("Callback must be a function.");
    }

    setTimeout(function () {
        callback(message);
    }, 5000);
}


function repeat(times, callback) {
    if (!Number.isInteger(times) || times < 0) {
        throw new Error("Times must be a non-negative integer.");
    }

    if (typeof callback !== "function") {
        throw new Error("Callback must be a function.");
    }

    for (let count = 1; count <= times; count++) {
        callback(count);
    }
}

module.exports = {
    convertToNumber,
    normalizeBoolean,
    describeValue,
    calculateBill,
    isEligible,
    demonstrateVarScope,
    demonstrateLetScope,
    demonstrateConstReassignment,
    greet,
    welcome,
    add,
    subtract,
    multiply,
    applyOperation,
    createMultiplier,
    executeLater,
    repeat
};